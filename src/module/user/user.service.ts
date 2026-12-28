import {
  BadRequestException,
  ConflictException,
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from '../../core/config';
import { Prisma } from '../../../generated/prisma/client';
import { IPayload } from '../../common/interface/IPayload.interface';
import { IRequiredPermission } from '../../common/interface/IRequiredPermission';
import { Crypt } from '../../infrastructure/lib/Crypt';
import { successRes } from '../../common/helper/success-response';
import { getPagination, paginatedRes } from '../../common/helper/pagination';
import { PERMISSIONS, permissionKey } from '../../common/helper/permissions';
import {
  assertCanGrantRoles,
  assertCanTakeOverUser,
  assertNotSuperadminTarget,
  getEffectivePermissions,
  isSuperadminUser,
} from '../../common/helper/effective-permissions';
import {
  currentSessionId,
  revokeAllSessions,
} from '../../common/helper/sessions';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { QueryUserDto } from './dto/query-user.dto';
import { UpdateMeDto } from './dto/update-me.dto';
import { ChangePasswordDto } from './dto/change-password.dto';
import {
  avatarUrl,
  hasImageSignature,
  removeAvatarFile,
} from './avatar-upload';

/** Javobda qaytariladigan maydonlar — password hech qachon qaytarilmaydi */
export const USER_SELECT = {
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

  async create(dto: CreateUserDto, currentUser: IPayload) {
    const { roleIds, password, birthDate, ...data } = dto;
    await this.ensureUsernameFree(data.username);
    await this.assertCanAssignRoles(
      Number(currentUser.sub),
      undefined,
      roleIds,
    );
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

  /** O'zi, superadmin yoki users:read permissioni bor foydalanuvchi ko'ra oladi */
  async findOne(id: number, currentUser: IPayload) {
    const isSelf = id === Number(currentUser.sub);
    if (
      !isSelf &&
      !(await this.hasPermissions(Number(currentUser.sub), [
        PERMISSIONS.USERS.READ,
      ]))
    ) {
      throw new ForbiddenException(
        `Permission denied: ${PERMISSIONS.USERS.READ.resource}:${PERMISSIONS.USERS.READ.action}`,
      );
    }
    return successRes(await this.getUserOrThrow(id));
  }

  async update(id: number, dto: UpdateUserDto, currentUser: IPayload) {
    await this.getUserOrThrow(id);
    const { roleIds, password, birthDate, ...data } = dto;
    const actorId = Number(currentUser.sub);
    const actorIsSuperadmin = await isSuperadminUser(this.db, actorId);
    await assertNotSuperadminTarget(
      this.db,
      actorId,
      id,
      "superadmin foydalanuvchini faqat superadmin o'zgartira oladi",
      actorIsSuperadmin,
    );
    await this.assertCanAssignRoles(actorId, id, roleIds, actorIsSuperadmin);
    if (password && id === actorId) {
      throw new BadRequestException(
        "O'z parolingizni PATCH /users/me/password orqali (eski parol bilan) o'zgartiring",
      );
    }
    if (password) {
      await assertCanTakeOverUser(this.db, actorId, id);
    }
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
        await tx.userRole.deleteMany({ where: { userId: id } });
        if (roleIds.length) {
          await tx.userRole.createMany({
            data: roleIds.map((roleId) => ({ userId: id, roleId })),
          });
        }
      }
      if (password) {
        // Parol admin tomonidan almashtirildi: eski sessiyalar yaroqsiz bo'ladi
        await revokeAllSessions(tx, id);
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
    const user = await this.getUserOrThrow(id);
    await assertNotSuperadminTarget(
      this.db,
      Number(currentUser.sub),
      id,
      "superadmin foydalanuvchini faqat superadmin o'chira oladi",
    );
    await this.db.user.delete({ where: { id } });
    await removeAvatarFile(user.profileImage);
    return successRes({});
  }

  // ---------- Self-service (/users/me) ----------

  async getMe(userId: number) {
    return successRes(await this.getUserOrThrow(userId));
  }

  async updateMe(userId: number, dto: UpdateMeDto) {
    await this.getUserOrThrow(userId);
    const { birthDate, ...data } = dto;
    if (data.username) {
      await this.ensureUsernameFree(data.username, userId);
    }
    const updateData: Prisma.UserUpdateInput = { ...data };
    if (birthDate) {
      updateData.birthDate = this.parseBirthDate(birthDate);
    }
    const user = await this.db.user.update({
      where: { id: userId },
      data: updateData,
      select: USER_SELECT,
    });
    return successRes(user);
  }

  /**
   * Parol almashtirilgach boshqa qurilmalardagi sessiyalar bekor qilinadi.
   * Joriy sessiya (refresh cookie orqali aniqlansa) saqlanadi, aks holda
   * barcha sessiyalar bekor qilinadi.
   */
  async changePassword(
    userId: number,
    dto: ChangePasswordDto,
    refreshToken?: string,
  ) {
    const user = await this.db.user.findUnique({
      where: { id: userId },
      select: { password: true },
    });
    if (!user) {
      throw new NotFoundException('Foydalanuvchi topilmadi');
    }
    const isMatch = await Crypt.compareData(dto.oldPassword, user.password);
    if (!isMatch) {
      throw new BadRequestException("Eski parol noto'g'ri");
    }
    if (dto.oldPassword === dto.newPassword) {
      throw new BadRequestException(
        'Yangi parol eski paroldan farq qilishi kerak',
      );
    }
    const hashed = await Crypt.hashData(dto.newPassword);
    const currentId = await currentSessionId(refreshToken, userId);
    const revokedCount = await this.db.$transaction(async (tx) => {
      await tx.user.update({
        where: { id: userId },
        data: { password: hashed },
      });
      return revokeAllSessions(tx, userId, currentId);
    });
    return successRes({
      message: currentId
        ? "Parol muvaffaqiyatli o'zgartirildi; boshqa qurilmalardagi sessiyalar yakunlandi"
        : "Parol muvaffaqiyatli o'zgartirildi; joriy sessiya aniqlanmagani uchun barcha sessiyalar yakunlandi, qaytadan tizimga kiring",
      revokedCount,
    });
  }

  async uploadAvatar(userId: number, file?: Express.Multer.File) {
    if (!file) {
      throw new BadRequestException("'avatar' fayli yuborilmadi");
    }
    try {
      if (!(await hasImageSignature(file.path, file.mimetype))) {
        throw new BadRequestException(
          'Fayl mazmuni rasm formatiga mos emas (jpeg, png yoki webp)',
        );
      }
      const current = await this.getUserOrThrow(userId);
      const user = await this.db.user.update({
        where: { id: userId },
        data: { profileImage: avatarUrl(file.filename) },
        select: USER_SELECT,
      });
      await removeAvatarFile(current.profileImage);
      return successRes(user);
    } catch (error) {
      await removeAvatarFile(avatarUrl(file.filename));
      throw error;
    }
  }

  async removeAvatar(userId: number) {
    const current = await this.getUserOrThrow(userId);
    if (!current.profileImage) {
      throw new NotFoundException('Profil rasmi mavjud emas');
    }
    const user = await this.db.user.update({
      where: { id: userId },
      data: { profileImage: null },
      select: USER_SELECT,
    });
    await removeAvatarFile(current.profileImage);
    return successRes(user);
  }

  // ---------- Helpers ----------

  /**
   * roleIds yuborilganda: superadmin (DB bo'yicha) yoki user-roles:create +
   * user-roles:delete permissionlari bo'lishi shart. O'z rollarini hech kim bu
   * yo'l bilan o'zgartira olmaydi. Superadmin bo'lmagan actor faqat ruxsatlari
   * o'zida bor rollarni yangi qo'sha oladi (olib tashlash user-roles:delete bilan).
   */
  private async assertCanAssignRoles(
    actorId: number,
    targetUserId: number | undefined,
    roleIds: number[] | undefined,
    actorIsSuperadmin?: boolean,
  ) {
    if (roleIds === undefined) {
      return;
    }
    if (targetUserId === actorId) {
      throw new ForbiddenException("O'z rollaringizni o'zgartira olmaysiz");
    }
    if (actorIsSuperadmin ?? (await isSuperadminUser(this.db, actorId))) {
      return;
    }
    const allowed = await this.hasPermissions(
      actorId,
      [PERMISSIONS.USER_ROLES.CREATE, PERMISSIONS.USER_ROLES.DELETE],
      false,
    );
    if (!allowed) {
      throw new ForbiddenException(
        'Rol biriktirish uchun user-roles:create va user-roles:delete permissionlari kerak',
      );
    }
    let addedRoleIds = roleIds;
    if (targetUserId !== undefined) {
      const current = await this.db.userRole.findMany({
        where: { userId: targetUserId },
        select: { roleId: true },
      });
      const currentIds = new Set(current.map((r) => r.roleId));
      addedRoleIds = roleIds.filter((rid) => !currentIds.has(rid));
    }
    await assertCanGrantRoles(this.db, actorId, addedRoleIds);
  }

  /**
   * PermissionGuard bilan bir xil qoida (umumiy getEffectivePermissions orqali).
   * Superadmin holati JWT dan emas, DB dan aniqlanadi.
   */
  private async hasPermissions(
    actorId: number,
    required: IRequiredPermission[],
    actorIsSuperadmin?: boolean,
  ): Promise<boolean> {
    if (actorIsSuperadmin ?? (await isSuperadminUser(this.db, actorId))) {
      return true;
    }
    const effective = await getEffectivePermissions(this.db, actorId);
    return required.every(({ resource, action }) =>
      effective.has(permissionKey(resource, action)),
    );
  }

  private async getUserOrThrow(id: number) {
    const user = await this.db.user.findUnique({
      where: { id },
      select: USER_SELECT,
    });
    if (!user) {
      throw new NotFoundException('Foydalanuvchi topilmadi');
    }
    return user;
  }

  /** username har doim kichik harfda saqlanadi; tekshiruv case-insensitive */
  private async ensureUsernameFree(username: string, exceptId?: number) {
    const exists = await this.db.user.findFirst({
      where: {
        username: { equals: username, mode: 'insensitive' },
        ...(exceptId && { NOT: { id: exceptId } }),
      },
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
