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
  assertCanGrantRoles,
  isSuperadminUser,
} from '../../common/helper/effective-permissions';
import { IPayload } from '../../common/interface/IPayload.interface';
import { CreateUserRoleDto } from './dto/create-user-role.dto';
import { QueryUserRoleDto } from './dto/query-user-role.dto';

const INCLUDE = {
  user: {
    select: { id: true, username: true, firstName: true, lastName: true },
  },
  role: true,
} satisfies Prisma.UserRoleInclude;

@Injectable()
export class UserRoleService {
  constructor(private readonly db: PrismaService) {}

  async create(dto: CreateUserRoleDto, actor: IPayload) {
    await this.validateRelations(dto.userId, dto.roleId);
    await this.guardChange(dto.userId, dto.roleId, actor, true);
    const exists = await this.db.userRole.findUnique({
      where: { userId_roleId: { userId: dto.userId, roleId: dto.roleId } },
    });
    if (exists) {
      throw new ConflictException("Bu bog'lanish allaqachon mavjud");
    }
    const item = await this.db.userRole.create({ data: dto, include: INCLUDE });
    return successRes(item, 201);
  }

  async findAll(query: QueryUserRoleDto) {
    const where: Prisma.UserRoleWhereInput = {
      userId: query.userId,
      roleId: query.roleId,
    };
    const [items, total] = await this.db.$transaction([
      this.db.userRole.findMany({
        where,
        include: INCLUDE,
        orderBy: [{ userId: 'asc' }, { roleId: 'asc' }],
        ...getPagination(query),
      }),
      this.db.userRole.count({ where }),
    ]);
    return paginatedRes(items, total, query);
  }

  async findOne(userId: number, roleId: number) {
    const item = await this.db.userRole.findUnique({
      where: { userId_roleId: { userId, roleId } },
      include: INCLUDE,
    });
    if (!item) {
      throw new NotFoundException('Foydalanuvchi roli topilmadi');
    }
    return successRes(item);
  }

  async remove(userId: number, roleId: number, actor: IPayload) {
    await this.getOrThrow(userId, roleId);
    await this.guardChange(userId, roleId, actor, false);
    await this.db.userRole.delete({
      where: { userId_roleId: { userId, roleId } },
    });
    return successRes({});
  }

  /**
   * Superadmin (DB bo'yicha) bo'lmagan foydalanuvchi:
   * - o'z rollarini o'zgartira olmaydi;
   * - superadmin foydalanuvchining rollarini o'zgartira olmaydi;
   * - rol berishda (`grants`): superadmin rolini va o'zida bo'lmagan ruxsatli
   *   rolni bera olmaydi.
   */
  private async guardChange(
    userId: number,
    roleId: number,
    actor: IPayload,
    grants: boolean,
  ) {
    const actorId = Number(actor.sub);
    if (await isSuperadminUser(this.db, actorId)) {
      return;
    }
    if (userId === actorId) {
      throw new ForbiddenException("O'z rollaringizni o'zgartira olmaysiz");
    }
    if (await isSuperadminUser(this.db, userId)) {
      throw new ForbiddenException(
        "Superadmin foydalanuvchining rollarini o'zgartirib bo'lmaydi",
      );
    }
    if (grants) {
      await assertCanGrantRoles(this.db, actorId, [roleId]);
    }
  }

  private async getOrThrow(userId: number, roleId: number) {
    const item = await this.db.userRole.findUnique({
      where: { userId_roleId: { userId, roleId } },
    });
    if (!item) {
      throw new NotFoundException('Foydalanuvchi roli topilmadi');
    }
    return item;
  }

  private async validateRelations(userId: number, roleId: number) {
    await ensureExists(
      this.db.user,
      { id: userId },
      `Foydalanuvchi topilmadi (userId=${userId})`,
    );
    await ensureExists(
      this.db.role,
      { id: roleId },
      `Rol topilmadi (roleId=${roleId})`,
    );
  }
}
