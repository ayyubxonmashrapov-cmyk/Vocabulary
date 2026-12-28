import { BadRequestException } from '@nestjs/common';
import type { MulterOptions } from '@nestjs/platform-express/multer/interfaces/multer-options.interface';
import { randomUUID } from 'node:crypto';
import { mkdirSync } from 'node:fs';
import { open, unlink } from 'node:fs/promises';
import { basename, join } from 'node:path';
import { diskStorage } from 'multer';

export const AVATAR_FIELD = 'avatar';
export const AVATAR_MAX_SIZE = 2 * 1024 * 1024;
export const AVATAR_URL_PREFIX = '/uploads/avatars/';
export const AVATAR_DIR = join(process.cwd(), 'uploads', 'avatars');

const AVATAR_EXTENSIONS: Record<string, string> = {
  'image/jpeg': '.jpg',
  'image/png': '.png',
  'image/webp': '.webp',
};

export const avatarUploadOptions: MulterOptions = {
  storage: diskStorage({
    destination: (_req, _file, cb) => {
      mkdirSync(AVATAR_DIR, { recursive: true });
      cb(null, AVATAR_DIR);
    },
    filename: (_req, file, cb) => {
      cb(null, `${randomUUID()}${AVATAR_EXTENSIONS[file.mimetype]}`);
    },
  }),
  limits: { fileSize: AVATAR_MAX_SIZE, files: 1 },
  fileFilter: (_req, file, cb) => {
    if (!AVATAR_EXTENSIONS[file.mimetype]) {
      return cb(
        new BadRequestException(
          'Faqat jpeg, png yoki webp formatdagi rasm yuklash mumkin',
        ),
        false,
      );
    }
    cb(null, true);
  },
};

export const avatarUrl = (filename: string) =>
  `${AVATAR_URL_PREFIX}${filename}`;

/** Lokal /uploads/avatars/ faylini o'chiradi; tashqi URL yoki yo'q fayl e'tiborsiz qoldiriladi. */
export async function removeAvatarFile(profileImage?: string | null) {
  if (!profileImage?.startsWith(AVATAR_URL_PREFIX)) {
    return;
  }
  const filePath = join(AVATAR_DIR, basename(profileImage));
  await unlink(filePath).catch(() => undefined);
}

/** Fayl mazmuni haqiqatan ham e'lon qilingan rasm formatida ekanini tekshiradi (magic bytes). */
export async function hasImageSignature(filePath: string, mimetype: string) {
  const handle = await open(filePath, 'r');
  try {
    const head = Buffer.alloc(12);
    await handle.read(head, 0, 12, 0);
    switch (mimetype) {
      case 'image/jpeg':
        return head[0] === 0xff && head[1] === 0xd8 && head[2] === 0xff;
      case 'image/png':
        return head
          .subarray(0, 8)
          .equals(
            Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]),
          );
      case 'image/webp':
        return (
          head.toString('ascii', 0, 4) === 'RIFF' &&
          head.toString('ascii', 8, 12) === 'WEBP'
        );
      default:
        return false;
    }
  } finally {
    await handle.close();
  }
}
