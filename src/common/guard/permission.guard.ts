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
import { Roles } from '../enum';
import { IPayload } from '../interface/IPayload.interface';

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
    const req = context.switchToHttp().getRequest();
    const user: IPayload | undefined = req.user;
    if (!user) {
      throw new UnauthorizedException('Foydalanuvchi topilmadi');
    }
    if (user.roles.includes(Roles.SUPERADMIN)) {
      return true;
    }

    const userId = Number(user.sub);
    // Bitta so'rov: kerakli permission lar + shu userning shaxsiy override i
    // + shu permission ni beradigan (DB dagi) rollaridan bittasi
    const permissions = await this.db.permission.findMany({
      where: {
        OR: required.map(({ resource, action }) => ({ resource, action })),
      },
      select: {
        resource: true,
        action: true,
        users: { where: { userId }, select: { isAllowed: true } },
        roles: {
          where: { role: { users: { some: { userId } } } },
          select: { roleId: true },
          take: 1,
        },
      },
    });

    for (const { resource, action } of required) {
      const rows = permissions.filter(
        (p) => p.resource === resource && p.action === action,
      );
      const overrides = rows.flatMap((p) => p.users);
      let allowed: boolean;
      if (overrides.length) {
        // UserPermission ustun: false = aniq taqiq (rol bersa ham)
        allowed = overrides.every((o) => o.isAllowed);
      } else {
        allowed = rows.some((p) => p.roles.length > 0);
      }
      if (!allowed) {
        throw new ForbiddenException(
          `Permission denied: ${resource}:${action}`,
        );
      }
    }
    return true;
  }
}
