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
import {
  isSystemPermission,
  permissionKey,
} from '../../common/helper/permissions';
import { CreatePermissionDto } from './dto/create-permission.dto';
import { UpdatePermissionDto } from './dto/update-permission.dto';
import { QueryPermissionDto } from './dto/query-permission.dto';

@Injectable()
export class PermissionService {
  constructor(private readonly db: PrismaService) {}

  async create(dto: CreatePermissionDto) {
    await this.ensurePairFree(dto.resource, dto.action);
    const permission = await this.db.permission.create({ data: dto });
    return successRes(permission, 201);
  }

  async findAll(query: QueryPermissionDto) {
    const where: Prisma.PermissionWhereInput = {
      resource: query.resource,
      ...(query.search && {
        OR: [
          { resource: { contains: query.search, mode: 'insensitive' } },
          { action: { contains: query.search, mode: 'insensitive' } },
        ],
      }),
    };
    const [items, total] = await this.db.$transaction([
      this.db.permission.findMany({
        where,
        orderBy: [{ resource: 'asc' }, { action: 'asc' }],
        ...getPagination(query),
      }),
      this.db.permission.count({ where }),
    ]);
    return paginatedRes(items, total, query);
  }

  async findOne(id: number) {
    return successRes(await this.getOrThrow(id));
  }

  async update(id: number, dto: UpdatePermissionDto) {
    const current = await this.getOrThrow(id);
    const resource = dto.resource ?? current.resource;
    const action = dto.action ?? current.action;
    if (resource !== current.resource || action !== current.action) {
      if (isSystemPermission(current.resource, current.action)) {
        throw new ForbiddenException(
          `'${permissionKey(current.resource, current.action)}' tizim ruxsati, uning resource/action qiymatini o'zgartirib bo'lmaydi (faqat description)`,
        );
      }
      await this.ensurePairFree(resource, action, id);
    }
    const permission = await this.db.permission.update({
      where: { id },
      data: dto,
    });
    return successRes(permission);
  }

  async remove(id: number) {
    const current = await this.getOrThrow(id);
    if (isSystemPermission(current.resource, current.action)) {
      throw new ForbiddenException(
        `'${permissionKey(current.resource, current.action)}' tizim ruxsati, uni o'chirib bo'lmaydi`,
      );
    }
    await this.db.permission.delete({ where: { id } });
    return successRes({});
  }

  private async getOrThrow(id: number) {
    const permission = await this.db.permission.findUnique({ where: { id } });
    if (!permission) {
      throw new NotFoundException('Ruxsat topilmadi');
    }
    return permission;
  }

  private async ensurePairFree(
    resource: string,
    action: string,
    exceptId?: number,
  ) {
    const exists = await this.db.permission.findUnique({
      where: { resource_action: { resource, action } },
      select: { id: true },
    });
    if (exists && exists.id !== exceptId) {
      throw new ConflictException(
        `'${resource}:${action}' ruxsati allaqachon mavjud`,
      );
    }
  }
}
