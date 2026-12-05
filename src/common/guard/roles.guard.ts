import {
  CanActivate,
  ExecutionContext,
  ForbiddenException,
  Injectable,
} from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { ROLES_KEY } from '../decorator/roles.decorator';
import { Roles } from '../enum';
import { IPayload } from '../interface/IPayload.interface';

@Injectable()
export class RolesGuard implements CanActivate {
  constructor(private readonly reflector: Reflector) {}

  canActivate(context: ExecutionContext): boolean {
    const requiredRoles = this.reflector.getAllAndOverride<string[]>(
      ROLES_KEY,
      [context.getHandler(), context.getClass()],
    );
    if (!requiredRoles) {
      return true;
    }
    const req = context.switchToHttp().getRequest();
    const user: IPayload | undefined = req.user;
    if (!user) {
      throw new ForbiddenException('Foydalanuvchi topilmadi');
    }
    if (user.roles.includes(Roles.SUPERADMIN)) {
      return true;
    }
    // 'ID' - foydalanuvchi faqat o'zining ma'lumotiga kira oladi (:id === user.sub)
    if (requiredRoles.includes('ID') && Number(req.params?.id) === user.sub) {
      return true;
    }
    const hasRole = user.roles.some((role) => requiredRoles.includes(role));
    if (!hasRole) {
      throw new ForbiddenException('Ruxsat etilmagan foydalanuvchi');
    }
    return true;
  }
}
