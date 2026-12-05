import 'dotenv/config';

export const env = {
  PORT: Number(process.env.PORT ?? 3000),
  DATABASE_URL: process.env.DATABASE_URL!,
  SUPERADMIN: {
    USERNAME: process.env.SUPERADMIN_USERNAME ?? 'superadmin',
    PASSWORD: process.env.SUPERADMIN_PASSWORD ?? 'superadmin123',
    FIRST_NAME: process.env.SUPERADMIN_FIRST_NAME ?? 'Super',
    LAST_NAME: process.env.SUPERADMIN_LAST_NAME ?? 'Admin',
    PHONE: process.env.SUPERADMIN_PHONE ?? null,
  },
  TOKEN: {
    ACCESS_KEY: process.env.ACCESS_TOKEN_KEY!,
    ACCESS_TIME: process.env.ACCESS_TOKEN_TIME ?? '1d',
    REFRESH_KEY: process.env.REFRESH_TOKEN_KEY!,
    REFRESH_TIME: process.env.REFRESH_TOKEN_TIME ?? '7d',
  },
};

export * from './database/prisma.module';
export * from './database/prisma.service';
