import {
  CanActivate,
  ExecutionContext,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import type { Request } from 'express';
import { Token } from '../../infrastructure/lib/Token';
import { IPayload } from '../interface/IPayload.interface';

@Injectable()
export class AuthGuard implements CanActivate {
  async canActivate(context: ExecutionContext): Promise<boolean> {
    const req = context
      .switchToHttp()
      .getRequest<Request & { user?: IPayload }>();
    const cookies = req.cookies as
      Record<string, string | undefined> | undefined;
    const accessToken = cookies?.accessToken;
    if (!accessToken) {
      throw new UnauthorizedException('Tizimga kirishda nosozlik');
    }
    // verifyToken yaroqsiz token uchun o'zi UnauthorizedException tashlaydi
    const data = await Token.verifyToken(accessToken, 'access');
    const user: IPayload = {
      sub: data.sub,
      username: data.username,
      roles: data.roles ?? [],
    };
    req.user = user;
    return true;
  }
}
