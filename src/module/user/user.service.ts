import {
  BadRequestException,
  ConflictException,
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from '../../core/config';
import { Prisma } from '../../../generated/prisma/client';
import { Roles } from '../../common/enum';
import { IPayload } from '../../common/interface/IPayload.interface';
import { Crypt } from '../../infrastructure/lib/Crypt';
import { successRes } from '../../common/helper/success-response';
import { getPagination, paginatedRes } from '../../common/helper/pagination';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { QueryUserDto } from './dto/query-user.dto';

// password hech qachon qaytarilmaydi
const USER_SELECT = {
  id: true,
  username: true,
  firstName: true,
  lastName: true,
  profileImage: true,
  gender: true,
  birthDate: true,
  phoneNumber: true,
  roles: { select: { role: { select: { id: true, title: true } } } },
} satisfies Prisma.UserSelect;

@Injectable()
export class UserService {
  constructor(private readonly db: PrismaService) {}

  async create(dto: CreateUserDto, actorRoles: string[]) {
    const { roleIds, password, birthDate, ...data } = dto;
    await this.ensureUsernameFree(data.username);
    await this.guardSuperadminRole(actorRoles, undefined, roleIds);
    const birth = this.parseBirthDate(birthDate);
    const hashed = await Crypt.hashData(password);

    const user = await this.db.$transaction(async (tx) => {
      if (roleIds?.length) {
        await this.ensureRolesExist(tx, roleIds);
      }
      return tx.user.create({
        data: {
          ...data,
          birthDate: birth,
          password: hashed,
          roles: roleIds?.length
            ? { create: roleIds.map((roleId) => ({ roleId })) }
            : undefined,
        },
        select: USER_SELECT,
      });
    });
    return successRes(user, 201);
  }

  async findAll(query: QueryUserDto) {
    const where: Prisma.UserWhereInput = {
      gender: query.gender,
      ...(query.search && {
        OR: [
          { username: { contains: query.search, mode: 'insensitive' } },
          { firstName: { contains: query.search, mode: 'insensitive' } },
          { lastName: { contains: query.search, mode: 'insensitive' } },
        ],
      }),
    };
    const [items, total] = await this.db.$transaction([
      this.db.user.findMany({
        where,
        select: USER_SELECT,
        orderBy: { id: 'asc' },
        ...getPagination(query),
      }),
      this.db.user.count({ where }),
    ]);
    return paginatedRes(items, total, query);
  }

  async findOne(id: number) {
    const user = await this.db.user.findUnique({
      where: { id },
      select: USER_SELECT,
    });
    if (!user) {
      throw new NotFoundException('Foydalanuvchi topilmadi');
    }
    return successRes(user);
  }

  async update(id: number, dto: UpdateUserDto, actorRoles: string[]) {
    await this.ensureExists(id);
    const { roleIds, password, birthDate, ...data } = dto;
    await this.guardSuperadminRole(actorRoles, id, roleIds);
    if (data.username) {
      await this.ensureUsernameFree(data.username, id);
    }
    const updateData: Prisma.UserUpdateInput = { ...data };
    if (birthDate) {
      updateData.birthDate = this.parseBirthDate(birthDate);
    }
    if (password) {
      updateData.password = await Crypt.hashData(password);
    }

    const user = await this.db.$transaction(async (tx) => {
      if (roleIds) {
        if (roleIds.length) {
          await this.ensureRolesExist(tx, roleIds);
        }
        // rollar to'liq almashtiriladi
        await tx.userRole.deleteMany({ where: { userId: id } });
        if (roleIds.length) {
          await tx.userRole.createMany({
            data: roleIds.map((roleId) => ({ userId: id, roleId })),
          });
        }
      }
      return tx.user.update({
        where: { id },
        data: updateData,
        select: USER_SELECT,
      });
    });
    return successRes(user);
  }

  async remove(id: number, currentUser: IPayload) {
    if (id === Number(currentUser.sub)) {
      throw new BadRequestException("O'zingizni o'chira olmaysiz");
    }
    await this.ensureExists(id);
    await this.guardSuperadminRole(currentUser.roles, id);
    // user_roles va user_permissions onDelete: Cascade orqali o'chadi
    await this.db.user.delete({ where: { id } });
    return successRes({});
  }

  // superadmin rolini faqat superadmin bera / olib tashlay oladi.
  // Superadmin bo'lmagan foydalanuvchi superadmin userni tahrirlay/o'chira olmaydi
  // (aks holda parolini o'zgartirib, uning huquqlarini egallab olishi mumkin)
  private async guardSuperadminRole(
    actorRoles: string[],
    targetUserId?: number,
    roleIds?: number[],
  ) {
    if (actorRoles.includes(Roles.SUPERADMIN)) {
      return;
    }
    const superRole = await this.db.role.findUnique({
      where: { title: Roles.SUPERADMIN },
      select: { id: true },
    });
    if (!superRole) {
      return;
    }
    if (roleIds?.includes(superRole.id)) {
      throw new ForbiddenException(
        'superadmin rolini faqat superadmin bera oladi',
      );
    }
    if (targetUserId !== undefined) {
      const isTargetSuper = await this.db.userRole.findUnique({
        where: {
          userId_roleId: { userId: targetUserId, roleId: superRole.id },
        },
        select: { userId: true },
      });
      if (isTargetSuper) {
        throw new ForbiddenException(
          "superadmin foydalanuvchini faqat superadmin o'zgartira oladi",
        );
      }
    }
  }

  private async ensureExists(id: number) {
    const user = await this.db.user.findUnique({
      where: { id },
      select: { id: true },
    });
    if (!user) {
      throw new NotFoundException('Foydalanuvchi topilmadi');
    }
  }

  private async ensureUsernameFree(username: string, exceptId?: number) {
    const exists = await this.db.user.findFirst({
      where: { username, ...(exceptId && { NOT: { id: exceptId } }) },
      select: { id: true },
    });
    if (exists) {
      throw new ConflictException(`'${username}' username band`);
    }
  }

  private async ensureRolesExist(
    tx: Prisma.TransactionClient,
    roleIds: number[],
  ) {
    const roles = await tx.role.findMany({
      where: { id: { in: roleIds } },
      select: { id: true },
    });
    const found = new Set(roles.map((r) => r.id));
    const missing = roleIds.filter((rid) => !found.has(rid));
    if (missing.length) {
      throw new NotFoundException(`Rol topilmadi: ${missing.join(', ')}`);
    }
  }

  private parseBirthDate(value: string): Date {
    const date = new Date(value);
    if (date.getTime() > Date.now()) {
      throw new BadRequestException(
        "birthDate kelajakdagi sana bo'lishi mumkin emas",
      );
    }
    return date;
  }
}
