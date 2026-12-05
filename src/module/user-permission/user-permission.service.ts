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
import { CreateUserPermissionDto } from './dto/create-user-permission.dto';
import { UpdateUserPermissionDto } from './dto/update-user-permission.dto';
import { QueryUserPermissionDto } from './dto/query-user-permission.dto';

const INCLUDE = { user: { select: { id: true, username: true, firstName: true, lastName: true } }, permission: true } satisfies Prisma.UserPermissionInclude;

@Injectable()
export class UserPermissionService {
  constructor(private readonly db: PrismaService) {}

  async create(dto: CreateUserPermissionDto) {
    await this.validateRelations(dto.userId, dto.permissionId);
    const exists = await this.db.userPermission.findUnique({
      where: { userId_permissionId: { userId: dto.userId, permissionId: dto.permissionId } },
    });
    if (exists) {
      throw new ConflictException("Bu bog'lanish allaqachon mavjud");
    }
    const item = await this.db.userPermission.create({ data: dto, include: INCLUDE });
    return successRes(item, 201);
  }

  async findAll(query: QueryUserPermissionDto) {
    const where: Prisma.UserPermissionWhereInput = {
      userId: query.userId,
      permissionId: query.permissionId,
      isAllowed: query.isAllowed,
    };
    const [items, total] = await this.db.$transaction([
      this.db.userPermission.findMany({
        where,
        include: INCLUDE,
        orderBy: [{ userId: 'asc' }, { permissionId: 'asc' }],
        ...getPagination(query),
      }),
      this.db.userPermission.count({ where }),
    ]);
    return paginatedRes(items, total, query);
  }

  async findOne(userId: number, permissionId: number) {
    const item = await this.db.userPermission.findUnique({
      where: { userId_permissionId: { userId, permissionId } },
      include: INCLUDE,
    });
    if (!item) {
      throw new NotFoundException("Foydalanuvchi ruxsati topilmadi");
    }
    return successRes(item);
  }

  async update(userId: number, permissionId: number, dto: UpdateUserPermissionDto) {
    await this.getOrThrow(userId, permissionId);
    const item = await this.db.userPermission.update({
      where: { userId_permissionId: { userId, permissionId } },
      data: dto,
      include: INCLUDE,
    });
    return successRes(item);
  }

  async remove(userId: number, permissionId: number) {
    await this.getOrThrow(userId, permissionId);
    await this.db.userPermission.delete({ where: { userId_permissionId: { userId, permissionId } } });
    return successRes({});
  }

  private async getOrThrow(userId: number, permissionId: number) {
    const item = await this.db.userPermission.findUnique({
      where: { userId_permissionId: { userId, permissionId } },
    });
    if (!item) {
      throw new NotFoundException("Foydalanuvchi ruxsati topilmadi");
    }
    return item;
  }

  private async validateRelations(userId: number, permissionId: number) {
    await ensureExists(this.db.user, { id: userId }, `Foydalanuvchi topilmadi (userId=${userId})`);
    await ensureExists(this.db.permission, { id: permissionId }, `Ruxsat topilmadi (permissionId=${permissionId})`);
  }
}
