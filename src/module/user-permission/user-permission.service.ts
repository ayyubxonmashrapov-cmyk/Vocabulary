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
import { IPayload } from '../../common/interface/IPayload.interface';
import { CreateUserPermissionDto } from './dto/create-user-permission.dto';
import { UpdateUserPermissionDto } from './dto/update-user-permission.dto';
import { QueryUserPermissionDto } from './dto/query-user-permission.dto';

const INCLUDE = {
  user: {
    select: { id: true, username: true, firstName: true, lastName: true },
  },
  permission: true,
} satisfies Prisma.UserPermissionInclude;

@Injectable()
export class UserPermissionService {
  constructor(private readonly db: PrismaService) {}

  async create(dto: CreateUserPermissionDto, actor: IPayload) {
    await this.validateRelations(dto.userId, dto.permissionId);
    await this.guardChange(actor, dto.userId, dto.permissionId, dto.isAllowed);
    const exists = await this.db.userPermission.findUnique({
      where: {
        userId_permissionId: {
          userId: dto.userId,
          permissionId: dto.permissionId,
        },
      },
    });
    if (exists) {
      throw new ConflictException("Bu bog'lanish allaqachon mavjud");
    }
    const item = await this.db.userPermission.create({
      data: dto,
      include: INCLUDE,
    });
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
      throw new NotFoundException('Foydalanuvchi ruxsati topilmadi');
    }
    return successRes(item);
  }

  async update(
    userId: number,
    permissionId: number,
    dto: UpdateUserPermissionDto,
    actor: IPayload,
  ) {
    await this.getOrThrow(userId, permissionId);
    await this.guardChange(actor, userId, permissionId, dto.isAllowed);
    const item = await this.db.userPermission.update({
      where: { userId_permissionId: { userId, permissionId } },
      data: dto,
      include: INCLUDE,
    });
    return successRes(item);
  }

  async remove(userId: number, permissionId: number, actor: IPayload) {
    const current = await this.getOrThrow(userId, permissionId);
    // Taqiqlovchi (isAllowed=false) override o'chirilsa, rol ruxsati qaytadi — bu ham berish
    await this.guardChange(actor, userId, permissionId, !current.isAllowed);
    await this.db.userPermission.delete({
      where: { userId_permissionId: { userId, permissionId } },
    });
    return successRes({});
  }

  /**
   * Superadmin bo'lmagan foydalanuvchi uchun cheklovlar:
   * - o'z override larini o'zgartira olmaydi;
   * - superadmin foydalanuvchining override larini o'zgartira olmaydi;
   * - o'zida bo'lmagan ruxsatni bera olmaydi (`grants` = natijada ruxsat beriladimi).
   */
  private async guardChange(
    actor: IPayload,
    userId: number,
    permissionId: number,
    grants: boolean,
  ) {
    const actorId = Number(actor.sub);
    if (await isSuperadminUser(this.db, actorId)) {
      return;
    }
    if (userId === actorId) {
      throw new ForbiddenException("O'z ruxsatlaringizni o'zgartira olmaysiz");
    }
    if (await isSuperadminUser(this.db, userId)) {
      throw new ForbiddenException(
        "Superadmin foydalanuvchining ruxsatlarini o'zgartirib bo'lmaydi",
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
        `'${key}' ruxsati sizda yo'q, uni boshqa foydalanuvchiga bera olmaysiz`,
      );
    }
  }

  private async getOrThrow(userId: number, permissionId: number) {
    const item = await this.db.userPermission.findUnique({
      where: { userId_permissionId: { userId, permissionId } },
    });
    if (!item) {
      throw new NotFoundException('Foydalanuvchi ruxsati topilmadi');
    }
    return item;
  }

  private async validateRelations(userId: number, permissionId: number) {
    await ensureExists(
      this.db.user,
      { id: userId },
      `Foydalanuvchi topilmadi (userId=${userId})`,
    );
    await ensureExists(
      this.db.permission,
      { id: permissionId },
      `Ruxsat topilmadi (permissionId=${permissionId})`,
    );
  }
}
