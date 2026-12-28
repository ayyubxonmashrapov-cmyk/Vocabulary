import 'dotenv/config';

/**
 * `ms` paketi (jsonwebtoken `expiresIn` uchun ishlatadi) bilan bir xil format:
 * "1500", "90s", "15m", "2 hours", "1w", "1.5d", "1y" va h.k.
 * Birliksiz qiymat — millisekund (jsonwebtoken string qiymatni ham shunday talqin qiladi).
 */
const DURATION_UNITS: Record<string, number> = {
  ms: 1,
  s: 1000,
  m: 60 * 1000,
  h: 60 * 60 * 1000,
  d: 24 * 60 * 60 * 1000,
  w: 7 * 24 * 60 * 60 * 1000,
  y: 365.25 * 24 * 60 * 60 * 1000,
};

const DURATION_ALIASES: Record<string, keyof typeof DURATION_UNITS> = {
  milliseconds: 'ms',
  millisecond: 'ms',
  msecs: 'ms',
  msec: 'ms',
  ms: 'ms',
  seconds: 's',
  second: 's',
  secs: 's',
  sec: 's',
  s: 's',
  minutes: 'm',
  minute: 'm',
  mins: 'm',
  min: 'm',
  m: 'm',
  hours: 'h',
  hour: 'h',
  hrs: 'h',
  hr: 'h',
  h: 'h',
  days: 'd',
  day: 'd',
  d: 'd',
  weeks: 'w',
  week: 'w',
  w: 'w',
  years: 'y',
  year: 'y',
  yrs: 'y',
  yr: 'y',
  y: 'y',
};

/** Muddat satrini millisekundga aylantiradi; noto'g'ri formatda `undefined`. */
export function durationToMs(value: string): number | undefined {
  const match = /^(-?(?:\d+)?\.?\d+) *([a-z]+)?$/i.exec(value.trim());
  if (!match) return undefined;
  const amount = parseFloat(match[1]);
  const unit = match[2] ? DURATION_ALIASES[match[2].toLowerCase()] : 'ms';
  if (!unit || !Number.isFinite(amount)) return undefined;
  return Math.round(amount * DURATION_UNITS[unit]);
}

function readEnv(name: string): string | undefined {
  const value = process.env[name]?.trim();
  return value ? value : undefined;
}

function loadEnv() {
  const required = ['DATABASE_URL', 'ACCESS_TOKEN_KEY', 'REFRESH_TOKEN_KEY'];
  const missing = required.filter((name) => !readEnv(name));
  if (missing.length > 0) {
    throw new Error(
      `Majburiy environment o'zgaruvchilari berilmagan: ${missing.join(', ')}`,
    );
  }

  const accessKey = readEnv('ACCESS_TOKEN_KEY')!;
  const refreshKey = readEnv('REFRESH_TOKEN_KEY')!;
  if (accessKey === refreshKey) {
    throw new Error(
      'ACCESS_TOKEN_KEY va REFRESH_TOKEN_KEY bir-biridan farq qilishi kerak',
    );
  }

  const accessTime = readEnv('ACCESS_TOKEN_TIME') ?? '15m';
  const refreshTime = readEnv('REFRESH_TOKEN_TIME') ?? '7d';
  const badTimes = (
    [
      ['ACCESS_TOKEN_TIME', accessTime],
      ['REFRESH_TOKEN_TIME', refreshTime],
    ] as const
  ).filter(([, value]) => {
    const ms = durationToMs(value);
    return ms === undefined || ms <= 0;
  });
  if (badTimes.length > 0) {
    throw new Error(
      `Token muddati noto'g'ri formatda: ${badTimes
        .map(([name, value]) => `${name}="${value}"`)
        .join(', ')} (masalan: 15m, 1h, 7d, 1w)`,
    );
  }

  return {
    PORT: Number(readEnv('PORT') ?? 3000),
    // Vergul bilan ajratilgan frontend manzillari (cookie bilan so'rovlar uchun)
    CORS_ORIGINS: (readEnv('CORS_ORIGIN') ?? 'http://localhost:5173')
      .split(',')
      .map((o) => o.trim())
      .filter(Boolean),
    DATABASE_URL: readEnv('DATABASE_URL')!,
    SUPERADMIN: {
      USERNAME: readEnv('SUPERADMIN_USERNAME') ?? 'superadmin',
      // Default parol yo'q: berilmasa superadmin yaratilmaydi (PrismaService ogohlantiradi)
      PASSWORD: readEnv('SUPERADMIN_PASSWORD'),
      FIRST_NAME: readEnv('SUPERADMIN_FIRST_NAME') ?? 'Super',
      LAST_NAME: readEnv('SUPERADMIN_LAST_NAME') ?? 'Admin',
      PHONE: readEnv('SUPERADMIN_PHONE') ?? null,
    },
    TOKEN: {
      ACCESS_KEY: accessKey,
      ACCESS_TIME: accessTime,
      ACCESS_TIME_MS: durationToMs(accessTime)!,
      REFRESH_KEY: refreshKey,
      REFRESH_TIME: refreshTime,
      REFRESH_TIME_MS: durationToMs(refreshTime)!,
    },
  };
}

export const env = loadEnv();

export * from './database/prisma.module';
export * from './database/prisma.service';
