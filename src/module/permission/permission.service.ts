import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from '../../core/config';
import { Prisma } from '../../../generated/prisma/client';
import { successRes } from '../../common/helper/success-response';
import { getPagination, paginatedRes } from '../../common/helper/pagination';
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
      await this.ensurePairFree(resource, action, id);
    }
    const permission = await this.db.permission.update({
      where: { id },
      data: dto,
    });
    return successRes(permission);
  }

  async remove(id: number) {
    await this.getOrThrow(id);
    // role_permissions va user_permissions onDelete: Cascade orqali o'chadi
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

  // sxemada unique yo'q, lekin resource + action takrorlanmasligi kerak
  private async ensurePairFree(
    resource: string,
    action: string,
    exceptId?: number,
  ) {
    const exists = await this.db.permission.findFirst({
      where: { resource, action, ...(exceptId && { NOT: { id: exceptId } }) },
      select: { id: true },
    });
    if (exists) {
      throw new ConflictException(
        `'${resource}:${action}' ruxsati allaqachon mavjud`,
      );
    }
  }
}
