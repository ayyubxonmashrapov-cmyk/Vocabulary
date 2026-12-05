import { PrismaClient } from '../../../generated/prisma/client';
import { ALL_PERMISSIONS } from './permissions';

const key = (resource: string, action: string) => `${resource}:${action}`;

export interface SeedPermissionsResult {
  createdCount: number;
  ids: number[];
}

// Idempotent: faqat DB da yo'q (resource, action) juftliklarini yaratadi.
// Natija: yaratilganlar soni va ALL_PERMISSIONS ga mos barcha permission id lari.
export async function seedPermissions(
  prisma: PrismaClient,
): Promise<SeedPermissionsResult> {
  const existing = await prisma.permission.findMany({
    select: { resource: true, action: true },
  });
  const existingKeys = new Set(existing.map((p) => key(p.resource, p.action)));

  const missing = ALL_PERMISSIONS.filter(
    (p) => !existingKeys.has(key(p.resource, p.action)),
  );
  if (missing.length) {
    await prisma.permission.createMany({
      data: missing.map(({ resource, action, description }) => ({
        resource,
        action,
        description,
      })),
    });
  }

  const all = await prisma.permission.findMany({
    where: {
      OR: ALL_PERMISSIONS.map(({ resource, action }) => ({ resource, action })),
    },
    select: { id: true },
  });
  return { createdCount: missing.length, ids: all.map((p) => p.id) };
}

// Idempotent: mavjud (roleId, permissionId) juftliklari o'tkazib yuboriladi.
// Natija: yangi biriktirilgan permissionlar soni.
export async function assignPermissionsToRole(
  prisma: PrismaClient,
  roleId: number,
  permissionIds: number[],
): Promise<number> {
  const { count } = await prisma.rolePermission.createMany({
    data: permissionIds.map((permissionId) => ({ roleId, permissionId })),
    skipDuplicates: true,
  });
  return count;
}
