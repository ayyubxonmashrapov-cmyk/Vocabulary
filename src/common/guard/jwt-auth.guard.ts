import {
  CanActivate,
  ExecutionContext,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import type { Request } from 'express';
import { Token } from '../../infrastructure/lib/Token';
import { PUBLIC_KEY } from '../decorator/public.decorator';
import { IPayload } from '../interface/IPayload.interface';

/**
 * Access token cookie sini tekshiradi. `@Public()` endpointlarda sessiyasi yo'q so'rov
 * mehmon sifatida o'tadi. Refresh token bor bo'lsa 401 qaytadi: klient sessiyani
 * yangilab qayta so'raydi, aks holda muddati o'tgan foydalanuvchi mehmonga aylanib qolardi.
 */
@Injectable()
export class AuthGuard implements CanActivate {
  constructor(private readonly reflector: Reflector) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const req = context
      .switchToHttp()
      .getRequest<Request & { user?: IPayload }>();
    const cookies = req.cookies as
      Record<string, string | undefined> | undefined;
    const accessToken = cookies?.accessToken;
    const allowGuest =
      !cookies?.refreshToken &&
      this.reflector.getAllAndOverride<boolean | undefined>(PUBLIC_KEY, [
        context.getHandler(),
        context.getClass(),
      ]);
    if (!accessToken) {
      if (allowGuest) {
        return true;
      }
      throw new UnauthorizedException('Tizimga kirishda nosozlik');
    }
    let data: IPayload;
    try {
      data = await Token.verifyToken(accessToken, 'access');
    } catch (error) {
      if (allowGuest) {
        return true;
      }
      throw error;
    }
    const user: IPayload = {
      sub: data.sub,
      username: data.username,
      roles: data.roles ?? [],
    };
    req.user = user;
    return true;
  }
}
