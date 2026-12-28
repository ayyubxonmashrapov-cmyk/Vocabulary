import type { PrismaService } from '../../core/config';
import { REFRESH_GRACE_MS, wasJustRotated } from './sessions';

jest.mock('../../infrastructure/lib/Token', () => ({ Token: {} }));

describe('wasJustRotated', () => {
  const check = (
    session: {
      userId: number;
      revokedAt: Date | null;
      replacedById: string | null;
    } | null,
    successorActive = true,
  ) => {
    const db = {
      refreshToken: {
        findUnique: jest.fn().mockResolvedValue(session),
        count: jest.fn().mockResolvedValue(successorActive ? 1 : 0),
      },
    };
    return wasJustRotated(db as unknown as PrismaService, 'old', 1);
  };
  const ago = (ms: number) => new Date(Date.now() - ms);
  const rotated = { userId: 1, revokedAt: ago(500), replacedById: 'new' };

  it('accepts a token rotated a moment ago by a parallel request', async () => {
    expect(await check(rotated)).toBe(true);
  });

  it('rejects reuse after the grace period', async () => {
    const revokedAt = ago(REFRESH_GRACE_MS + 1000);
    expect(await check({ ...rotated, revokedAt })).toBe(false);
  });

  it('rejects when the new session was already ended', async () => {
    expect(await check(rotated, false)).toBe(false);
  });

  it('rejects unknown, signed-out and foreign sessions', async () => {
    expect(await check(null)).toBe(false);
    expect(await check({ ...rotated, replacedById: null })).toBe(false);
    expect(await check({ ...rotated, userId: 2 })).toBe(false);
  });
});
