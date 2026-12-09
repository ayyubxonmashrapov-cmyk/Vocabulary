import {
  ConflictException,
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from '../../core/config';
import { Prisma } from '../../../generated/prisma/client';
import { successRes } from '../../common/helper/success-response';
import { getPagination, paginatedRes } from '../../common/helper/pagination';
import { ensureExists } from '../../common/helper/ensure-exists';
import {
  getEffectivePermissions,
  isSuperadminUser,
} from '../../common/helper/effective-permissions';
import { permissionKey } from '../../common/helper/permissions';
import { Roles } from '../../common/enum';
import { IPayload } from '../../common/interface/IPayload.interface';
import { CreateRolePermissionDto } from './dto/create-role-permission.dto';
import { QueryRolePermissionDto } from './dto/query-role-permission.dto';

const INCLUDE = {
  role: true,
  permission: true,
} satisfies Prisma.RolePermissionInclude;

@Injectable()
export class RolePermissionService {
  constructor(private readonly db: PrismaService) {}

  async create(dto: CreateRolePermissionDto, actor: IPayload) {
    await this.validateRelations(dto.roleId, dto.permissionId);
    await this.guardChange(actor, dto.roleId, dto.permissionId, true);
    const exists = await this.db.rolePermission.findUnique({
      where: {
        roleId_permissionId: {
          roleId: dto.roleId,
          permissionId: dto.permissionId,
        },
      },
    });
    if (exists) {
      throw new ConflictException("Bu bog'lanish allaqachon mavjud");
    }
    const item = await this.db.rolePermission.create({
      data: dto,
      include: INCLUDE,
    });
    return successRes(item, 201);
  }

  async findAll(query: QueryRolePermissionDto) {
    const where: Prisma.RolePermissionWhereInput = {
      roleId: query.roleId,
      permissionId: query.permissionId,
    };
    const [items, total] = await this.db.$transaction([
      this.db.rolePermission.findMany({
        where,
        include: INCLUDE,
        orderBy: [{ roleId: 'asc' }, { permissionId: 'asc' }],
        ...getPagination(query),
      }),
      this.db.rolePermission.count({ where }),
    ]);
    return paginatedRes(items, total, query);
  }

  async findOne(roleId: number, permissionId: number) {
    const item = await this.db.rolePermission.findUnique({
      where: { roleId_permissionId: { roleId, permissionId } },
      include: INCLUDE,
    });
    if (!item) {
      throw new NotFoundException('Rol ruxsati topilmadi');
    }
    return successRes(item);
  }

  async remove(roleId: number, permissionId: number, actor: IPayload) {
    await this.getOrThrow(roleId, permissionId);
    await this.guardChange(actor, roleId, permissionId, false);
    await this.db.rolePermission.delete({
      where: { roleId_permissionId: { roleId, permissionId } },
    });
    return successRes({});
  }

  /**
   * - superadmin rolining ruxsatlari API orqali hech kim tomonidan o'zgartirilmaydi;
   * Superadmin bo'lmagan foydalanuvchi uchun:
   * - o'zida bor rolni o'zgartira olmaydi;
   * - o'zida bo'lmagan ruxsatni rolga biriktira olmaydi (`grants`).
   */
  private async guardChange(
    actor: IPayload,
    roleId: number,
    permissionId: number,
    grants: boolean,
  ) {
    const role = await this.db.role.findUnique({
      where: { id: roleId },
      select: { title: true },
    });
    if (role?.title === Roles.SUPERADMIN) {
      throw new ForbiddenException(
        "superadmin rolining ruxsatlarini o'zgartirib bo'lmaydi",
      );
    }
    const actorId = Number(actor.sub);
    if (await isSuperadminUser(this.db, actorId)) {
      return;
    }
    const holdsRole = await this.db.userRole.findUnique({
      where: { userId_roleId: { userId: actorId, roleId } },
      select: { roleId: true },
    });
    if (holdsRole) {
      throw new ForbiddenException(
        "O'zingizga biriktirilgan rolning ruxsatlarini o'zgartira olmaysiz",
      );
    }
    if (!grants) {
      return;
    }
    const permission = await this.db.permission.findUnique({
      where: { id: permissionId },
      select: { resource: true, action: true },
    });
    if (!permission) {
      throw new NotFoundException(
        `Ruxsat topilmadi (permissionId=${permissionId})`,
      );
    }
    const key = permissionKey(permission.resource, permission.action);
    const actorPermissions = await getEffectivePermissions(this.db, actorId);
    if (!actorPermissions.has(key)) {
      throw new ForbiddenException(
        `'${key}' ruxsati sizda yo'q, uni rolga biriktira olmaysiz`,
      );
    }
  }

  private async getOrThrow(roleId: number, permissionId: number) {
    const item = await this.db.rolePermission.findUnique({
      where: { roleId_permissionId: { roleId, permissionId } },
    });
    if (!item) {
      throw new NotFoundException('Rol ruxsati topilmadi');
    }
    return item;
  }

  private async validateRelations(roleId: number, permissionId: number) {
    await ensureExists(
      this.db.role,
      { id: roleId },
      `Rol topilmadi (roleId=${roleId})`,
    );
    await ensureExists(
      this.db.permission,
      { id: permissionId },
      `Ruxsat topilmadi (permissionId=${permissionId})`,
    );
  }
}
