import {
  CanActivate,
  ExecutionContext,
  ForbiddenException,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { PrismaService } from '../../core/config';
import { PERMISSION_KEY } from '../decorator/permission.decorator';
import { IRequiredPermission } from '../interface/IRequiredPermission';
import {
  getEffectivePermissions,
  hasSuperadminRole,
  IAccessRequest,
  resolveRequestRoles,
} from '../helper/effective-permissions';
import { permissionKey } from '../helper/permissions';

@Injectable()
export class PermissionGuard implements CanActivate {
  constructor(
    private readonly reflector: Reflector,
    private readonly db: PrismaService,
  ) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const required = this.reflector.getAllAndOverride<IRequiredPermission[]>(
      PERMISSION_KEY,
      [context.getHandler(), context.getClass()],
    );
    if (!required?.length) {
      return true;
    }
    const req = context.switchToHttp().getRequest<IAccessRequest>();
    const user = req.user;
    if (!user) {
      throw new UnauthorizedException('Foydalanuvchi topilmadi');
    }
    // Rollar JWT dan emas, DB dan olinadi (RolesGuard bilan bitta so'rov bo'lishiladi)
    const roles = await resolveRequestRoles(this.db, req);
    if (hasSuperadminRole(roles)) {
      return true;
    }

    // Foydalanuvchi override lari (isAllowed) rol ruxsatlaridan ustun turadi
    const effective = await getEffectivePermissions(this.db, Number(user.sub));
    for (const { resource, action } of required) {
      if (!effective.has(permissionKey(resource, action))) {
        throw new ForbiddenException(
          `Permission denied: ${resource}:${action}`,
        );
      }
    }
    return true;
  }
}
