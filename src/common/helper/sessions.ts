import type { Request } from 'express';
import { Prisma } from '../../../generated/prisma/client';
import { PrismaService } from '../../core/config';
import { Token } from '../../infrastructure/lib/Token';
import { IPayload } from '../interface/IPayload.interface';
import { IToken } from '../interface/IToken.interface';

/**
 * Refresh token sessiyalari (refresh_tokens jadvali).
 * Har bir refresh token JWT `jti` claimi orqali bitta qatorga bog'lanadi:
 * refresh faqat bekor qilinmagan va muddati o'tmagan qator bo'lsa ishlaydi.
 * Access tokenlar stateless qoladi (qisqa muddatli).
 */

/** Bekor qilingan sessiyalar shuncha kun saqlanadi (reuse aniqlash uchun) */
export const REVOKED_SESSION_RETENTION_DAYS = 30;

/**
 * Almashtirilgan refresh token shu vaqt ichida qayta kelsa, bu o'g'irlik emas:
 * bir nechta tab bir vaqtda refresh qilgan
 */
export const REFRESH_GRACE_MS = 10 * 1000;

const USER_AGENT_MAX = 256;
const IP_MAX = 64;

export interface ISessionMeta {
  userAgent: string | null;
  ip: string | null;
}

/** PrismaService yoki $transaction ichidagi tx */
type SessionDb = Pick<Prisma.TransactionClient, 'refreshToken'>;

export function sessionMeta(req: Request): ISessionMeta {
  const userAgent = req.get('user-agent')?.trim();
  const ip = req.ip ?? req.socket?.remoteAddress;
  return {
    userAgent: userAgent ? userAgent.slice(0, USER_AGENT_MAX) : null,
    ip: ip ? ip.slice(0, IP_MAX) : null,
  };
}

/**
 * Cookie dagi refresh tokenni tekshirib, sessiya id si (jti) va egasini qaytaradi.
 * Token yo'q yoki yaroqsiz bo'lsa `undefined` (xato tashlamaydi).
 * DB tekshirilmaydi — faqat JWT imzosi va muddati.
 */
export async function readSessionCookie(
  refreshToken: string | undefined,
): Promise<{ id: string; userId: number } | undefined> {
  if (!refreshToken) {
    return undefined;
  }
  try {
    const data = await Token.verifyToken(refreshToken, 'refresh');
    return { id: data.jti, userId: Number(data.sub) };
  } catch {
    return undefined;
  }
}

/** Joriy so'rovning sessiya id si — faqat shu foydalanuvchiga tegishli bo'lsa */
export async function currentSessionId(
  refreshToken: string | undefined,
  userId: number,
): Promise<string | undefined> {
  const session = await readSessionCookie(refreshToken);
  return session?.userId === userId ? session.id : undefined;
}

/** Yangi sessiya: tokenlar yaratiladi va refresh_tokens ga yoziladi */
export async function issueSession(
  db: PrismaService,
  payload: IPayload,
  meta: ISessionMeta,
): Promise<IToken> {
  await cleanupSessions(db, Number(payload.sub));
  const tokens = await Token.getToken(payload);
  await db.refreshToken.create({
    data: {
      id: tokens.refreshJti,
      userId: Number(payload.sub),
      expiresAt: tokens.refreshExpiresAt,
      ...meta,
    },
  });
  return tokens;
}

/**
 * Refresh token rotation: eski sessiya bekor qilinadi (replacedById = yangi jti)
 * va yangisi yaratiladi — bitta tranzaksiyada.
 * Eski sessiya shu orada boshqa so'rov tomonidan bekor qilingan / muddati
 * o'tgan bo'lsa `null` qaytaradi (hech narsa yozilmaydi).
 */
export async function rotateSession(
  db: PrismaService,
  oldId: string,
  payload: IPayload,
  meta: ISessionMeta,
): Promise<IToken | null> {
  const tokens = await Token.getToken(payload);
  const now = new Date();
  return db.$transaction(async (tx) => {
    // Shartli update: parallel refresh so'rovlaridan faqat bittasi o'tadi
    const { count } = await tx.refreshToken.updateMany({
      where: {
        id: oldId,
        userId: Number(payload.sub),
        revokedAt: null,
        expiresAt: { gt: now },
      },
      data: { revokedAt: now, replacedById: tokens.refreshJti },
    });
    if (count !== 1) {
      return null;
    }
    await tx.refreshToken.create({
      data: {
        id: tokens.refreshJti,
        userId: Number(payload.sub),
        expiresAt: tokens.refreshExpiresAt,
        ...meta,
      },
    });
    return tokens;
  });
}

/**
 * `id` sessiyasi hozirgina almashtirilganmi va o'rniga kelgan sessiya hali faolmi
 * (chiqib ketilgan yoki bekor qilingan bo'lsa — false).
 */
export async function wasJustRotated(
  db: SessionDb,
  id: string,
  userId: number,
): Promise<boolean> {
  const session = await db.refreshToken.findUnique({
    where: { id },
    select: { userId: true, revokedAt: true, replacedById: true },
  });
  if (
    !session?.replacedById ||
    !session.revokedAt ||
    session.userId !== userId ||
    Date.now() - session.revokedAt.getTime() > REFRESH_GRACE_MS
  ) {
    return false;
  }
  const active = await db.refreshToken.count({
    where: {
      id: session.replacedById,
      userId,
      revokedAt: null,
      expiresAt: { gt: new Date() },
    },
  });
  return active > 0;
}

/** Bitta sessiyani bekor qiladi; bekor qilingan bo'lsa true */
export async function revokeSession(
  db: SessionDb,
  id: string,
  userId: number,
): Promise<boolean> {
  const { count } = await db.refreshToken.updateMany({
    where: { id, userId, revokedAt: null, expiresAt: { gt: new Date() } },
    data: { revokedAt: new Date() },
  });
  return count > 0;
}

/** Foydalanuvchining barcha faol sessiyalarini bekor qiladi (exceptId dan tashqari) */
export async function revokeAllSessions(
  db: SessionDb,
  userId: number,
  exceptId?: string,
): Promise<number> {
  const { count } = await db.refreshToken.updateMany({
    where: {
      userId,
      revokedAt: null,
      ...(exceptId && { NOT: { id: exceptId } }),
    },
    data: { revokedAt: new Date() },
  });
  return count;
}

/** Foydalanuvchining faol sessiyalari (yangilari birinchi) */
export function findActiveSessions(db: SessionDb, userId: number) {
  return db.refreshToken.findMany({
    where: { userId, revokedAt: null, expiresAt: { gt: new Date() } },
    select: {
      id: true,
      createdAt: true,
      expiresAt: true,
      userAgent: true,
      ip: true,
    },
    orderBy: { createdAt: 'desc' },
  });
}

/**
 * Muddati o'tgan va uzoq vaqt oldin bekor qilingan sessiyalarni o'chiradi.
 * Muddati o'tgan refresh token JWT darajasida ham rad etiladi, shuning uchun
 * uning qatori kerak emas.
 */
async function cleanupSessions(db: SessionDb, userId: number): Promise<void> {
  const now = Date.now();
  await db.refreshToken.deleteMany({
    where: {
      userId,
      OR: [
        { expiresAt: { lt: new Date(now) } },
        {
          revokedAt: {
            lt: new Date(
              now - REVOKED_SESSION_RETENTION_DAYS * 24 * 60 * 60 * 1000,
            ),
          },
        },
      ],
    },
  });
}
