import {
  createParamDecorator,
  ExecutionContext,
  UnauthorizedException,
} from '@nestjs/common';
import type { Request } from 'express';
import { IPayload } from '../interface/IPayload.interface';

type AuthRequest = Request & { user?: IPayload };

export const UserId = createParamDecorator(
  (_key: string | undefined, ctx: ExecutionContext): number => {
    const req = ctx.switchToHttp().getRequest<AuthRequest>();
    const userId = req.user?.sub;
    if (!userId) {
      throw new UnauthorizedException('Foydalanuvchi topilmadi');
    }
    return Number(userId);
  },
);

export const CurrentUser = createParamDecorator(
  (_key: string | undefined, ctx: ExecutionContext): IPayload => {
    const req = ctx.switchToHttp().getRequest<AuthRequest>();
    if (!req.user) {
      throw new UnauthorizedException('Foydalanuvchi topilmadi');
    }
    return req.user;
  },
);

/** `@Public()` endpointlarda: so'rov tizimga kirmasdan yuborilgan */
export const IsGuest = createParamDecorator(
  (_key: string | undefined, ctx: ExecutionContext): boolean =>
    !ctx.switchToHttp().getRequest<AuthRequest>().user,
);
