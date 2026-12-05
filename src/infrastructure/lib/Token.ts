import { UnauthorizedException } from '@nestjs/common';
import { JwtService, JwtSignOptions } from '@nestjs/jwt';
import type { Response } from 'express';
import { env } from '../../core/config';
import { IPayload } from '../../common/interface/IPayload.interface';
import { IToken } from '../../common/interface/IToken.interface';

const UNIT_MS: Record<string, number> = {
  s: 1000,
  m: 60 * 1000,
  h: 60 * 60 * 1000,
  d: 24 * 60 * 60 * 1000,
};

// '15m', '12h', '7d', '30s' yoki faqat son (sekund) -> millisekund
function toMs(time: string): number {
  const match = /^(\d+)\s*([smhd])?$/.exec(time.trim());
  if (!match) {
    throw new Error(`Token muddati noto'g'ri formatda: ${time}`);
  }
  return Number(match[1]) * UNIT_MS[match[2] ?? 's'];
}

export class Token {
  private static readonly jwt = new JwtService();

  static async getToken(payload: IPayload): Promise<IToken> {
    const [accessToken, refreshToken] = await Promise.all([
      this.jwt.signAsync(payload, {
        secret: env.TOKEN.ACCESS_KEY,
        expiresIn: env.TOKEN.ACCESS_TIME as JwtSignOptions['expiresIn'],
      }),
      this.jwt.signAsync(payload, {
        secret: env.TOKEN.REFRESH_KEY,
        expiresIn: env.TOKEN.REFRESH_TIME as JwtSignOptions['expiresIn'],
      }),
    ]);
    return { accessToken, refreshToken };
  }

  static async verifyToken(
    token: string,
    type: 'access' | 'refresh',
  ): Promise<IPayload & { iat?: number; exp?: number }> {
    try {
      return await this.jwt.verifyAsync(token, {
        secret:
          type === 'access' ? env.TOKEN.ACCESS_KEY : env.TOKEN.REFRESH_KEY,
      });
    } catch {
      throw new UnauthorizedException('Tizimga kirishda nosozlik');
    }
  }

  static setCookie(
    res: Response,
    accessToken: string,
    refreshToken?: string,
  ): void {
    res.cookie('accessToken', accessToken, {
      httpOnly: true,
      secure: false,
      maxAge: toMs(env.TOKEN.ACCESS_TIME),
    });
    if (refreshToken) {
      res.cookie('refreshToken', refreshToken, {
        httpOnly: true,
        secure: false,
        maxAge: toMs(env.TOKEN.REFRESH_TIME),
      });
    }
  }

  static clearCookie(res: Response): void {
    res.clearCookie('refreshToken');
    res.clearCookie('accessToken');
  }
}
