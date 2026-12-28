import { ForbiddenException, UnauthorizedException } from '@nestjs/common';
import { PrismaClient } from '../../../generated/prisma/client';
import { Roles } from '../enum';
import { IPayload } from '../interface/IPayload.interface';
import { permissionKey } from './permissions';

/** Guardlar o'rtasida bitta so'rov ichida bo'lishiladigan ma'lumotlar */
export interface IAccessRequest {
  user?: IPayload;
  userRoles?: string[];
}

/**
 * Foydalanuvchining hozirgi rollari (DB dan). Foydalanuvchi mavjud bo'lmasa `null`.
 */
export async function getUserRoleTitles(
  db: PrismaClient,
  userId: number,
): Promise<string[] | null> {
  const user = await db.user.findUnique({
    where: { id: userId },
    select: { roles: { select: { role: { select: { title: true } } } } },
  });
  return user ? user.roles.map((r) => r.role.title) : null;
}

/**
 * So'rov egasining rollarini DB dan bir marta yuklab `req.userRoles` ga keshlaydi
 * (RolesGuard va PermissionGuard bitta so'rovni bo'lishadi). JWT dagi `roles`
 * ham yangilanadi, shunda `@CurrentUser()` doim dolzarb rollarni beradi.
 * Foydalanuvchi o'chirilgan bo'lsa — 401.
 */
export async function resolveRequestRoles(
  db: PrismaClient,
  req: IAccessRequest,
): Promise<string[]> {
  if (req.userRoles) {
    return req.userRoles;
  }
  const user = req.user;
  if (!user) {
    throw new UnauthorizedException('Foydalanuvchi topilmadi');
  }
  const roles = await getUserRoleTitles(db, Number(user.sub));
  if (!roles) {
    throw new UnauthorizedException('Foydalanuvchi topilmadi');
  }
  req.userRoles = roles;
  user.roles = roles;
  return roles;
}

export const hasSuperadminRole = (roles: readonly string[]): boolean =>
  roles.includes(Roles.SUPERADMIN);

/** Foydalanuvchi superadmin rolga egami (DB bo'yicha) */
export async function isSuperadminUser(
  db: PrismaClient,
  userId: number,
): Promise<boolean> {
  const count = await db.userRole.count({
    where: { userId, role: { title: Roles.SUPERADMIN } },
  });
  return count > 0;
}

/**
 * Foydalanuvchining amaldagi ruxsatlari `"resource:action"` ko'rinishida:
 * rol ruxsatlari ∪ override(isAllowed=true) − override(isAllowed=false).
 */
export async function getEffectivePermissions(
  db: PrismaClient,
  userId: number,
): Promise<Set<string>> {
  const [rolePermissions, overrides] = await Promise.all([
    db.permission.findMany({
      where: { roles: { some: { role: { users: { some: { userId } } } } } },
      select: { resource: true, action: true },
    }),
    db.userPermission.findMany({
      where: { userId },
      select: {
        isAllowed: true,
        permission: { select: { resource: true, action: true } },
      },
    }),
  ]);

  const effective = new Set(
    rolePermissions.map((p) => permissionKey(p.resource, p.action)),
  );
  for (const { isAllowed, permission } of overrides) {
    if (isAllowed) {
      effective.add(permissionKey(permission.resource, permission.action));
    }
  }
  for (const { isAllowed, permission } of overrides) {
    if (!isAllowed) {
      effective.delete(permissionKey(permission.resource, permission.action));
    }
  }
  return effective;
}

/**
 * `required` ruxsatlardan `effective` da yo'qlarini (tartiblangan, takrorsiz) qaytaradi.
 */
const missingPermissionKeys = (
  required: Iterable<string>,
  effective: ReadonlySet<string>,
): string[] =>
  [...new Set(required)].filter((key) => !effective.has(key)).sort();

/**
 * "O'zingda yo'q narsani bera olmaysiz" qoidasi rollar uchun.
 * Superadmin (DB bo'yicha) — cheklovsiz. Boshqalar uchun:
 * - superadmin rolini bera olmaydi;
 * - `roleIds` dagi rollarning barcha ruxsatlari actor ning amaldagi
 *   ruxsatlarida bo'lishi shart, aks holda yetishmaganlari ro'yxati bilan 403.
 * Mavjud bo'lmagan rol id lari e'tiborsiz qoldiriladi (404 ni chaqiruvchi beradi).
 */
export async function assertCanGrantRoles(
  db: PrismaClient,
  actorId: number,
  roleIds: readonly number[],
): Promise<void> {
  if (!roleIds.length || (await isSuperadminUser(db, actorId))) {
    return;
  }
  const roles = await db.role.findMany({
    where: { id: { in: [...roleIds] } },
    select: {
      title: true,
      permissions: {
        select: { permission: { select: { resource: true, action: true } } },
      },
    },
  });
  if (roles.some((role) => hasSuperadminRole([role.title]))) {
    throw new ForbiddenException(
      'superadmin rolini faqat superadmin bera oladi',
    );
  }
  const required = roles.flatMap((role) =>
    role.permissions.map(({ permission }) =>
      permissionKey(permission.resource, permission.action),
    ),
  );
  if (!required.length) {
    return;
  }
  const missing = missingPermissionKeys(
    required,
    await getEffectivePermissions(db, actorId),
  );
  if (missing.length) {
    throw new ForbiddenException(
      `Quyidagi ruxsatlar sizda yo'q, ularni o'z ichiga olgan rolni bera olmaysiz: ${missing.join(', ')}`,
    );
  }
}

/**
 * Superadmin bo'lmagan actor superadmin foydalanuvchini o'zgartira olmaydi.
 * `actorIsSuperadmin` oldindan ma'lum bo'lsa, qayta so'rov qilinmaydi.
 */
export async function assertNotSuperadminTarget(
  db: PrismaClient,
  actorId: number,
  targetUserId: number,
  message: string,
  actorIsSuperadmin?: boolean,
): Promise<void> {
  const actorIsSuper =
    actorIsSuperadmin ?? (await isSuperadminUser(db, actorId));
  if (!actorIsSuper && (await isSuperadminUser(db, targetUserId))) {
    throw new ForbiddenException(message);
  }
}

/**
 * Hisobni egallab olish (masalan, parolni almashtirish) orqali imtiyoz oshirishning
 * oldini oladi: superadmin bo'lmagan actor faqat ruxsatlari o'zinikidan
 * oshmaydigan (va superadmin bo'lmagan) foydalanuvchiga shunday amal qila oladi.
 */
export async function assertCanTakeOverUser(
  db: PrismaClient,
  actorId: number,
  targetUserId: number,
): Promise<void> {
  if (await isSuperadminUser(db, actorId)) {
    return;
  }
  if (await isSuperadminUser(db, targetUserId)) {
    throw new ForbiddenException(
      "superadmin foydalanuvchini faqat superadmin o'zgartira oladi",
    );
  }
  const [actorPermissions, targetPermissions] = await Promise.all([
    getEffectivePermissions(db, actorId),
    getEffectivePermissions(db, targetUserId),
  ]);
  const missing = missingPermissionKeys(targetPermissions, actorPermissions);
  if (missing.length) {
    throw new ForbiddenException(
      `Foydalanuvchida sizda yo'q ruxsatlar bor (${missing.join(', ')}), uning parolini o'zgartira olmaysiz`,
    );
  }
}
