export const PERMISSIONS = {
  WORDS: {
    CREATE: {
      resource: 'words',
      action: 'create',
      description: "So'z yaratish",
    },
    UPDATE: {
      resource: 'words',
      action: 'update',
      description: "So'z tahrirlash",
    },
    DELETE: {
      resource: 'words',
      action: 'delete',
      description: "So'z o'chirish",
    },
  },
  MEANINGS: {
    CREATE: {
      resource: 'meanings',
      action: 'create',
      description: "Ma'no yaratish",
    },
    UPDATE: {
      resource: 'meanings',
      action: 'update',
      description: "Ma'no tahrirlash",
    },
    DELETE: {
      resource: 'meanings',
      action: 'delete',
      description: "Ma'no o'chirish",
    },
  },
  MEANING_PROPERTIES: {
    CREATE: {
      resource: 'meaning-properties',
      action: 'create',
      description: "Ma'no xususiyati yaratish",
    },
    DELETE: {
      resource: 'meaning-properties',
      action: 'delete',
      description: "Ma'no xususiyati o'chirish",
    },
  },
  EXAMPLES: {
    CREATE: {
      resource: 'examples',
      action: 'create',
      description: 'Misol yaratish',
    },
    UPDATE: {
      resource: 'examples',
      action: 'update',
      description: 'Misol tahrirlash',
    },
    DELETE: {
      resource: 'examples',
      action: 'delete',
      description: "Misol o'chirish",
    },
  },
  DICTIONARIES: {
    CREATE: {
      resource: 'dictionaries',
      action: 'create',
      description: "Lug'at yaratish",
    },
    UPDATE: {
      resource: 'dictionaries',
      action: 'update',
      description: "Lug'at tahrirlash",
    },
    DELETE: {
      resource: 'dictionaries',
      action: 'delete',
      description: "Lug'at o'chirish",
    },
  },
  LANGUAGES: {
    CREATE: {
      resource: 'languages',
      action: 'create',
      description: 'Til yaratish',
    },
    UPDATE: {
      resource: 'languages',
      action: 'update',
      description: 'Til tahrirlash',
    },
    DELETE: {
      resource: 'languages',
      action: 'delete',
      description: "Til o'chirish",
    },
  },
  PARTS_OF_SPEECH: {
    CREATE: {
      resource: 'parts-of-speech',
      action: 'create',
      description: "So'z turkumi yaratish",
    },
    UPDATE: {
      resource: 'parts-of-speech',
      action: 'update',
      description: "So'z turkumi tahrirlash",
    },
    DELETE: {
      resource: 'parts-of-speech',
      action: 'delete',
      description: "So'z turkumi o'chirish",
    },
  },
  POS_PROPERTY_CATEGORIES: {
    CREATE: {
      resource: 'pos-property-categories',
      action: 'create',
      description: "So'z turkumi xususiyat kategoriyasi yaratish",
    },
    DELETE: {
      resource: 'pos-property-categories',
      action: 'delete',
      description: "So'z turkumi xususiyat kategoriyasi o'chirish",
    },
  },
  PROPERTIES: {
    CREATE: {
      resource: 'properties',
      action: 'create',
      description: 'Xususiyat yaratish',
    },
    UPDATE: {
      resource: 'properties',
      action: 'update',
      description: 'Xususiyat tahrirlash',
    },
    DELETE: {
      resource: 'properties',
      action: 'delete',
      description: "Xususiyat o'chirish",
    },
  },
  PROPERTY_CATEGORIES: {
    CREATE: {
      resource: 'property-categories',
      action: 'create',
      description: 'Xususiyat kategoriyasi yaratish',
    },
    UPDATE: {
      resource: 'property-categories',
      action: 'update',
      description: 'Xususiyat kategoriyasi tahrirlash',
    },
    DELETE: {
      resource: 'property-categories',
      action: 'delete',
      description: "Xususiyat kategoriyasi o'chirish",
    },
  },
  PRONUNCIATIONS: {
    CREATE: {
      resource: 'pronunciations',
      action: 'create',
      description: 'Talaffuz yaratish',
    },
    UPDATE: {
      resource: 'pronunciations',
      action: 'update',
      description: 'Talaffuz tahrirlash',
    },
    DELETE: {
      resource: 'pronunciations',
      action: 'delete',
      description: "Talaffuz o'chirish",
    },
  },
  PRONUNCIATION_CATEGORIES: {
    CREATE: {
      resource: 'pronunciation-categories',
      action: 'create',
      description: 'Talaffuz kategoriyasi yaratish',
    },
    UPDATE: {
      resource: 'pronunciation-categories',
      action: 'update',
      description: 'Talaffuz kategoriyasi tahrirlash',
    },
    DELETE: {
      resource: 'pronunciation-categories',
      action: 'delete',
      description: "Talaffuz kategoriyasi o'chirish",
    },
  },
  USERS: {
    READ: {
      resource: 'users',
      action: 'read',
      description: "Foydalanuvchilarni ko'rish",
    },
    CREATE: {
      resource: 'users',
      action: 'create',
      description: 'Foydalanuvchi yaratish',
    },
    UPDATE: {
      resource: 'users',
      action: 'update',
      description: 'Foydalanuvchi tahrirlash',
    },
    DELETE: {
      resource: 'users',
      action: 'delete',
      description: "Foydalanuvchi o'chirish",
    },
  },
  ROLES: {
    CREATE: {
      resource: 'roles',
      action: 'create',
      description: 'Rol yaratish',
    },
    UPDATE: {
      resource: 'roles',
      action: 'update',
      description: 'Rol tahrirlash',
    },
    DELETE: {
      resource: 'roles',
      action: 'delete',
      description: "Rol o'chirish",
    },
  },
  PERMISSIONS: {
    CREATE: {
      resource: 'permissions',
      action: 'create',
      description: 'Permission yaratish',
    },
    UPDATE: {
      resource: 'permissions',
      action: 'update',
      description: 'Permission tahrirlash',
    },
    DELETE: {
      resource: 'permissions',
      action: 'delete',
      description: "Permission o'chirish",
    },
  },
  USER_ROLES: {
    CREATE: {
      resource: 'user-roles',
      action: 'create',
      description: 'Foydalanuvchiga rol biriktirish',
    },
    DELETE: {
      resource: 'user-roles',
      action: 'delete',
      description: 'Foydalanuvchiga rol olib tashlash',
    },
  },
  ROLE_PERMISSIONS: {
    CREATE: {
      resource: 'role-permissions',
      action: 'create',
      description: 'Rolga permission biriktirish',
    },
    DELETE: {
      resource: 'role-permissions',
      action: 'delete',
      description: 'Rolga permission olib tashlash',
    },
  },
  // ---- Learner features (Phase 0) ----
  WORD_RELATIONS: {
    CREATE: {
      resource: 'word-relations',
      action: 'create',
      description: "So'zlar orasida bog'lanish (sinonim, antonim...) yaratish",
    },
    UPDATE: {
      resource: 'word-relations',
      action: 'update',
      description: "So'zlar bog'lanishini tahrirlash",
    },
    DELETE: {
      resource: 'word-relations',
      action: 'delete',
      description: "So'zlar bog'lanishini o'chirish",
    },
  },
  WORD_OF_THE_DAY: {
    UPDATE: {
      resource: 'word-of-the-day',
      action: 'update',
      description: "Kun so'zini belgilash yoki almashtirish",
    },
  },
  USER_PERMISSIONS: {
    CREATE: {
      resource: 'user-permissions',
      action: 'create',
      description: 'Foydalanuvchiga permission biriktirish',
    },
    UPDATE: {
      resource: 'user-permissions',
      action: 'update',
      description: 'Foydalanuvchiga permission tahrirlash',
    },
    DELETE: {
      resource: 'user-permissions',
      action: 'delete',
      description: 'Foydalanuvchiga permission olib tashlash',
    },
  },
} as const;

type TPermissionGroups = typeof PERMISSIONS;

export type TPermission = {
  [
    G in keyof TPermissionGroups
  ]: TPermissionGroups[G][keyof TPermissionGroups[G]];
}[keyof TPermissionGroups];

export const ALL_PERMISSIONS: readonly TPermission[] = Object.values(
  PERMISSIONS,
).flatMap((group) => Object.values(group) as TPermission[]);

export const permissionKey = (resource: string, action: string): string =>
  `${resource}:${action}`;

const SYSTEM_PERMISSION_KEYS: ReadonlySet<string> = new Set(
  ALL_PERMISSIONS.map((p) => permissionKey(p.resource, p.action)),
);

/** Kod ichida e'lon qilingan (startupda seed qilinadigan) tizim permissionimi */
export const isSystemPermission = (resource: string, action: string): boolean =>
  SYSTEM_PERMISSION_KEYS.has(permissionKey(resource, action));
