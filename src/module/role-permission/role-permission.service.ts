import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from '../../core/config';
import { Prisma } from '../../../generated/prisma/client';
import { successRes } from '../../common/helper/success-response';
import { getPagination, paginatedRes } from '../../common/helper/pagination';
import { ensureExists } from '../../common/helper/ensure-exists';
import { CreateRolePermissionDto } from './dto/create-role-permission.dto';
import { QueryRolePermissionDto } from './dto/query-role-permission.dto';

const INCLUDE = { role: true, permission: true } satisfies Prisma.RolePermissionInclude;

@Injectable()
export class RolePermissionService {
  constructor(private readonly db: PrismaService) {}

  async create(dto: CreateRolePermissionDto) {
    await this.validateRelations(dto.roleId, dto.permissionId);
    const exists = await this.db.rolePermission.findUnique({
      where: { roleId_permissionId: { roleId: dto.roleId, permissionId: dto.permissionId } },
    });
    if (exists) {
      throw new ConflictException("Bu bog'lanish allaqachon mavjud");
    }
    const item = await this.db.rolePermission.create({ data: dto, include: INCLUDE });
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
      throw new NotFoundException("Rol ruxsati topilmadi");
    }
    return successRes(item);
  }

  async remove(roleId: number, permissionId: number) {
    await this.getOrThrow(roleId, permissionId);
    await this.db.rolePermission.delete({ where: { roleId_permissionId: { roleId, permissionId } } });
    return successRes({});
  }

  private async getOrThrow(roleId: number, permissionId: number) {
    const item = await this.db.rolePermission.findUnique({
      where: { roleId_permissionId: { roleId, permissionId } },
    });
    if (!item) {
      throw new NotFoundException("Rol ruxsati topilmadi");
    }
    return item;
  }

  private async validateRelations(roleId: number, permissionId: number) {
    await ensureExists(this.db.role, { id: roleId }, `Rol topilmadi (roleId=${roleId})`);
    await ensureExists(this.db.permission, { id: permissionId }, `Ruxsat topilmadi (permissionId=${permissionId})`);
  }
}
