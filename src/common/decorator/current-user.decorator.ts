import {
  createParamDecorator,
  ExecutionContext,
  UnauthorizedException,
} from '@nestjs/common';
import { IPayload } from '../interface/IPayload.interface';

export const UserId = createParamDecorator(
  (_key: string | undefined, ctx: ExecutionContext) => {
    const req = ctx.switchToHttp().getRequest();
    const userId = req.user?.sub;
    if (!userId) {
      throw new UnauthorizedException('Foydalanuvchi topilmadi');
    }
    return Number(userId);
  },
);

// To'liq token payload (sub, username, roles)
export const CurrentUser = createParamDecorator(
  (_key: string | undefined, ctx: ExecutionContext): IPayload => {
    const req = ctx.switchToHttp().getRequest();
    if (!req.user) {
      throw new UnauthorizedException('Foydalanuvchi topilmadi');
    }
    return req.user;
  },
);
