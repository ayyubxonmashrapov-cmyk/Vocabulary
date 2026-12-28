import {
  createParamDecorator,
  ExecutionContext,
  UnauthorizedException,
} from '@nestjs/common';
import type { Request } from 'express';

export const RefreshToken = createParamDecorator(
  (_key: string | undefined, ctx: ExecutionContext): string => {
    const req = ctx.switchToHttp().getRequest<Request>();
    const cookies = req.cookies as
      Record<string, string | undefined> | undefined;
    const refreshToken = cookies?.refreshToken;
    if (!refreshToken) {
      throw new UnauthorizedException('Tizimga kirishda nosozlik');
    }
    return refreshToken;
  },
);

/** Refresh token cookie si (bo'lmasa `undefined`, xato tashlamaydi) */
export const OptionalRefreshToken = createParamDecorator(
  (_key: string | undefined, ctx: ExecutionContext): string | undefined => {
    const req = ctx.switchToHttp().getRequest<Request>();
    const cookies = req.cookies as
      Record<string, string | undefined> | undefined;
    return cookies?.refreshToken || undefined;
  },
);
