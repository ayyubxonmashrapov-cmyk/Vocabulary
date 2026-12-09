import {
  CanActivate,
  ExecutionContext,
  ForbiddenException,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { PrismaService } from '../../core/config';
import { ROLES_KEY } from '../decorator/roles.decorator';
import { SELF_ID } from '../enum';
import {
  hasSuperadminRole,
  IAccessRequest,
  resolveRequestRoles,
} from '../helper/effective-permissions';

@Injectable()
export class RolesGuard implements CanActivate {
  constructor(
    private readonly reflector: Reflector,
    private readonly db: PrismaService,
  ) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const requiredRoles = this.reflector.getAllAndOverride<string[]>(
      ROLES_KEY,
      [context.getHandler(), context.getClass()],
    );
    if (!requiredRoles) {
      return true;
    }
    const req = context
      .switchToHttp()
      .getRequest<IAccessRequest & { params?: Record<string, string> }>();
    const user = req.user;
    if (!user) {
      throw new UnauthorizedException('Foydalanuvchi topilmadi');
    }
    // Rollar JWT dan emas, DB dan olinadi (rol olib tashlansa darhol kuchga kiradi)
    const roles = await resolveRequestRoles(this.db, req);
    if (hasSuperadminRole(roles)) {
      return true;
    }
    if (
      requiredRoles.includes(SELF_ID) &&
      Number(req.params?.id) === Number(user.sub)
    ) {
      return true;
    }
    const hasRole = roles.some((role) => requiredRoles.includes(role));
    if (!hasRole) {
      throw new ForbiddenException('Ruxsat etilmagan foydalanuvchi');
    }
    return true;
  }
}
