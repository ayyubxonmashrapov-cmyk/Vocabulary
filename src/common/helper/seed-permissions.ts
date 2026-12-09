import { PrismaClient } from '../../../generated/prisma/client';
import { ALL_PERMISSIONS, permissionKey } from './permissions';

export interface SeedPermissionsResult {
  createdCount: number;
  ids: number[];
}

export async function seedPermissions(
  prisma: PrismaClient,
): Promise<SeedPermissionsResult> {
  const existing = await prisma.permission.findMany({
    select: { resource: true, action: true },
  });
  const existingKeys = new Set(
    existing.map((p) => permissionKey(p.resource, p.action)),
  );

  const missing = ALL_PERMISSIONS.filter(
    (p) => !existingKeys.has(permissionKey(p.resource, p.action)),
  );
  let createdCount = 0;
  if (missing.length) {
    // @@unique([resource, action]) — parallel startuplarda ham dublikat yaratilmaydi
    const { count } = await prisma.permission.createMany({
      data: missing.map(({ resource, action, description }) => ({
        resource,
        action,
        description,
      })),
      skipDuplicates: true,
    });
    createdCount = count;
  }

  const all = await prisma.permission.findMany({
    where: {
      OR: ALL_PERMISSIONS.map(({ resource, action }) => ({ resource, action })),
    },
    select: { id: true },
  });
  return { createdCount, ids: all.map((p) => p.id) };
}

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
