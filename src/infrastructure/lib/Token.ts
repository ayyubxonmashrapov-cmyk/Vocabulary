import { randomUUID } from 'node:crypto';
import { UnauthorizedException } from '@nestjs/common';
import { JwtService, JwtSignOptions } from '@nestjs/jwt';
import type { CookieOptions, Response } from 'express';
import { env } from '../../core/config';
import {
  IPayload,
  IVerifiedPayload,
} from '../../common/interface/IPayload.interface';
import { IToken } from '../../common/interface/IToken.interface';

function baseCookieOptions(): CookieOptions {
  return {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    path: '/',
  };
}

export class Token {
  private static readonly jwt = new JwtService();

  static async getToken(payload: IPayload): Promise<IToken> {
    // Faqat kerakli claimlar: tashqaridan kelgan typ/iat/exp tokenga tushmaydi
    const claims = {
      sub: payload.sub,
      username: payload.username,
      roles: payload.roles,
    };
    // jti — refresh_tokens jadvalidagi sessiya id si (server tomonda bekor qilish uchun)
    const refreshJti = randomUUID();
    const [accessToken, refreshToken] = await Promise.all([
      this.jwt.signAsync<IPayload>(
        { ...claims, typ: 'access' },
        {
          secret: env.TOKEN.ACCESS_KEY,
          expiresIn: env.TOKEN.ACCESS_TIME as JwtSignOptions['expiresIn'],
        },
      ),
      this.jwt.signAsync<IPayload>(
        { ...claims, typ: 'refresh' },
        {
          secret: env.TOKEN.REFRESH_KEY,
          expiresIn: env.TOKEN.REFRESH_TIME as JwtSignOptions['expiresIn'],
          jwtid: refreshJti,
        },
      ),
    ]);
    // DB dagi expiresAt JWT exp bilan aynan bir xil bo'lishi uchun tokendan o'qiladi
    const { exp } = this.jwt.decode<{ exp?: number }>(refreshToken);
    const refreshExpiresAt = exp
      ? new Date(exp * 1000)
      : new Date(Date.now() + env.TOKEN.REFRESH_TIME_MS);
    return { accessToken, refreshToken, refreshJti, refreshExpiresAt };
  }

  static async verifyToken(
    token: string,
    type: 'refresh',
  ): Promise<IVerifiedPayload & { jti: string }>;
  static async verifyToken(
    token: string,
    type: 'access',
  ): Promise<IVerifiedPayload>;
  static async verifyToken(
    token: string,
    type: 'access' | 'refresh',
  ): Promise<IVerifiedPayload> {
    let data: IVerifiedPayload;
    try {
      data = await this.jwt.verifyAsync<IVerifiedPayload>(token, {
        secret:
          type === 'access' ? env.TOKEN.ACCESS_KEY : env.TOKEN.REFRESH_KEY,
      });
    } catch {
      throw new UnauthorizedException('Tizimga kirishda nosozlik');
    }
    // Access token refresh o'rnida (yoki aksincha) ishlatilmasligi uchun
    if (data.typ !== type) {
      throw new UnauthorizedException('Tizimga kirishda nosozlik');
    }
    // jti siz (eski) refresh token sessiyaga bog'lanmagan — qabul qilinmaydi
    if (type === 'refresh' && !data.jti) {
      throw new UnauthorizedException('Tizimga kirishda nosozlik');
    }
    return data;
  }

  static setCookie(
    res: Response,
    accessToken: string,
    refreshToken?: string,
  ): void {
    res.cookie('accessToken', accessToken, {
      ...baseCookieOptions(),
      maxAge: env.TOKEN.ACCESS_TIME_MS,
    });
    if (refreshToken) {
      res.cookie('refreshToken', refreshToken, {
        ...baseCookieOptions(),
        maxAge: env.TOKEN.REFRESH_TIME_MS,
      });
    }
  }

  static clearCookie(res: Response): void {
    // clearCookie set qilingan cookie bilan bir xil opsiyalarni olishi kerak
    res.clearCookie('refreshToken', baseCookieOptions());
    res.clearCookie('accessToken', baseCookieOptions());
  }
}
