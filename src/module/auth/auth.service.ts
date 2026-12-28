import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
  UnauthorizedException,
} from '@nestjs/common';
import type { Request, Response } from 'express';
import { PrismaService } from '../../core/config';
import { Crypt } from '../../infrastructure/lib/Crypt';
import { Token } from '../../infrastructure/lib/Token';
import { successRes } from '../../common/helper/success-response';
import {
  IPayload,
  IVerifiedPayload,
} from '../../common/interface/IPayload.interface';
import { Roles } from '../../common/enum';
import { SignInDto } from './dto/sign-in.dto';
import { SignUpDto } from './dto/sign-up.dto';
import { getEffectivePermissions } from '../../common/helper/effective-permissions';
import { permissionKey } from '../../common/helper/permissions';
import { IToken } from '../../common/interface/IToken.interface';
import {
  currentSessionId,
  findActiveSessions,
  issueSession,
  readSessionCookie,
  revokeAllSessions,
  revokeSession,
  rotateSession,
  wasJustRotated,
  sessionMeta,
} from '../../common/helper/sessions';

const ROLE_TITLES_SELECT = {
  roles: { select: { role: { select: { title: true } } } },
} as const;

@Injectable()
export class AuthService {
  /** Mavjud bo'lmagan username uchun ham bcrypt ishlaydi: javob vaqtidan username borligi bilinmaydi */
  private readonly dummyHash = Crypt.hashData('');

  constructor(private readonly db: PrismaService) {}

  async signUp(dto: SignUpDto, req: Request, res: Response) {
    const { password, birthDate, ...data } = dto;
    const username = dto.username.trim().toLowerCase();

    const exists = await this.db.user.findFirst({
      where: { username: { equals: username, mode: 'insensitive' } },
      select: { id: true },
    });
    if (exists) {
      throw new ConflictException(`'${username}' username band`);
    }

    const user = await this.db.user.create({
      data: {
        ...data,
        username,
        birthDate: this.parseBirthDate(birthDate),
        password: await Crypt.hashData(password),
      },
      select: { id: true, username: true },
    });

    return this.startSession({ ...user, roles: [] }, req, res);
  }

  async signIn(dto: SignInDto, req: Request, res: Response) {
    const username = dto.username.trim().toLowerCase();
    // Eski (katta harfli) username lar ham ishlashi uchun case-insensitive qidiruv
    const user = await this.db.user.findFirst({
      where: { username: { equals: username, mode: 'insensitive' } },
      orderBy: { id: 'asc' },
      select: {
        id: true,
        username: true,
        password: true,
        ...ROLE_TITLES_SELECT,
      },
    });
    const isMatchPass = await Crypt.compareData(
      dto.password,
      user ? user.password : await this.dummyHash,
    );
    if (!user || !isMatchPass) {
      throw new UnauthorizedException('Username yoki parol xato');
    }
    return this.startSession(
      {
        id: user.id,
        username: user.username,
        roles: user.roles.map((r) => r.role.title),
      },
      req,
      res,
    );
  }

  async refreshToken(refreshToken: string, req: Request, res: Response) {
    let verified: IVerifiedPayload & { jti: string };
    try {
      verified = await Token.verifyToken(refreshToken, 'refresh');
    } catch (error) {
      Token.clearCookie(res);
      throw error;
    }
    const userId = Number(verified.sub);

    const session = await this.db.refreshToken.findUnique({
      where: { id: verified.jti },
      select: {
        userId: true,
        revokedAt: true,
        replacedById: true,
        expiresAt: true,
      },
    });
    if (
      !session ||
      session.userId !== userId ||
      session.revokedAt ||
      session.expiresAt <= new Date()
    ) {
      // Allaqachon almashtirilgan (rotated) token qayta kelgan — u o'g'irlangan
      // bo'lishi mumkin: foydalanuvchining barcha sessiyalari bekor qilinadi
      if (session?.replacedById) {
        if (await wasJustRotated(this.db, verified.jti, userId)) {
          return this.respondToParallelRefresh(userId, res);
        }
        await revokeAllSessions(this.db, session.userId);
        return this.rejectRefresh(res, true);
      }
      return this.rejectRefresh(res, false);
    }

    const payload = await this.loadPayload(userId, res);
    // Refresh token rotation: eski sessiya bekor qilinadi, yangisi yaratiladi
    const tokens = await rotateSession(
      this.db,
      verified.jti,
      payload,
      sessionMeta(req),
    );
    if (!tokens) {
      // Shu token parallel so'rovda ishlatilgan (masalan, ikkinchi tab)
      if (await wasJustRotated(this.db, verified.jti, userId)) {
        return this.respondToParallelRefresh(userId, res);
      }
      await revokeAllSessions(this.db, userId);
      return this.rejectRefresh(res, true);
    }
    return this.respondWithTokens(payload, tokens, res);
  }

  /**
   * Parallel refresh: birinchi so'rov yangi refresh cookie ni o'rnatgan, shuning uchun
   * bu yerda faqat access token beriladi (refresh cookie ustidan yozilmaydi).
   */
  private async respondToParallelRefresh(userId: number, res: Response) {
    const payload = await this.loadPayload(userId, res);
    const { accessToken } = await Token.getToken(payload);
    Token.setCookie(res, accessToken);
    return this.sessionRes(payload);
  }

  /** Rollar DB dan qayta o'qiladi: olib tashlangan rollar yangi tokenga tushmaydi */
  private async loadPayload(userId: number, res: Response): Promise<IPayload> {
    const user = await this.db.user.findUnique({
      where: { id: userId },
      select: { id: true, username: true, ...ROLE_TITLES_SELECT },
    });
    if (!user) {
      Token.clearCookie(res);
      throw new UnauthorizedException('Tizimda bunday foydalanuvchi topilmadi');
    }
    return this.toPayload({
      id: user.id,
      username: user.username,
      roles: user.roles.map((r) => r.role.title),
    });
  }

  /** Joriy sessiyani bekor qiladi; token yaroqsiz bo'lsa ham cookie lar tozalanadi */
  async signOut(refreshToken: string | undefined, res: Response) {
    const session = await readSessionCookie(refreshToken);
    if (session) {
      await revokeSession(this.db, session.id, session.userId);
    }
    Token.clearCookie(res);
    return successRes({});
  }

  /** Foydalanuvchining barcha qurilmalaridagi sessiyalarini bekor qiladi */
  async signOutAll(userId: number, res: Response) {
    const revokedCount = await revokeAllSessions(this.db, userId);
    Token.clearCookie(res);
    return successRes({
      message: 'Barcha qurilmalardagi sessiyalar yakunlandi',
      revokedCount,
    });
  }

  async sessions(userId: number, refreshToken: string | undefined) {
    const currentId = await currentSessionId(refreshToken, userId);
    const sessions = await findActiveSessions(this.db, userId);
    return successRes(
      sessions.map((session) => ({
        ...session,
        current: session.id === currentId,
      })),
    );
  }

  async revokeSession(
    userId: number,
    id: string,
    refreshToken: string | undefined,
    res: Response,
  ) {
    const revoked = await revokeSession(this.db, id, userId);
    if (!revoked) {
      throw new NotFoundException('Sessiya topilmadi');
    }
    if ((await currentSessionId(refreshToken, userId)) === id) {
      Token.clearCookie(res);
    }
    return successRes({});
  }

  async me(userId: number) {
    const user = await this.db.user.findUnique({
      where: { id: userId },
      select: {
        id: true,
        username: true,
        firstName: true,
        lastName: true,
        profileImage: true,
        gender: true,
        birthDate: true,
        phoneNumber: true,
        ...ROLE_TITLES_SELECT,
      },
    });
    if (!user) {
      throw new NotFoundException('Foydalanuvchi topilmadi');
    }
    const { roles, ...rest } = user;
    const roleTitles = roles.map((r) => r.role.title);
    const permissions = await this.getEffectivePermissions(
      user.id,
      roleTitles.includes(Roles.SUPERADMIN),
    );
    return successRes({ ...rest, roles: roleTitles, permissions });
  }

  /**
   * Foydalanuvchining amaldagi ruxsatlari ("resource:action"), tartiblangan.
   * Superadmin — bazadagi barcha ruxsatlar.
   */
  private async getEffectivePermissions(
    userId: number,
    isSuperadmin: boolean,
  ): Promise<string[]> {
    if (isSuperadmin) {
      const all = await this.db.permission.findMany({
        select: { resource: true, action: true },
      });
      return [
        ...new Set(all.map((p) => permissionKey(p.resource, p.action))),
      ].sort();
    }
    return [...(await getEffectivePermissions(this.db, userId))].sort();
  }

  private toPayload(user: {
    id: number;
    username: string;
    roles: string[];
  }): IPayload {
    return { sub: user.id, username: user.username, roles: user.roles };
  }

  /** signup/signin: yangi sessiya (refresh_tokens qatori) + cookie lar */
  private async startSession(
    user: { id: number; username: string; roles: string[] },
    req: Request,
    res: Response,
  ) {
    const payload = this.toPayload(user);
    const tokens = await issueSession(this.db, payload, sessionMeta(req));
    return this.respondWithTokens(payload, tokens, res);
  }

  private rejectRefresh(res: Response, reuseDetected: boolean): never {
    Token.clearCookie(res);
    throw new UnauthorizedException(
      reuseDetected
        ? 'Refresh token qayta ishlatildi: xavfsizlik uchun barcha sessiyalar yakunlandi, qaytadan tizimga kiring'
        : 'Sessiya yaroqsiz yoki yakunlangan, qaytadan tizimga kiring',
    );
  }

  private respondWithTokens(payload: IPayload, tokens: IToken, res: Response) {
    Token.setCookie(res, tokens.accessToken, tokens.refreshToken);
    return this.sessionRes(payload);
  }

  private sessionRes(payload: IPayload) {
    return successRes(
      {
        id: payload.sub,
        username: payload.username,
        roles: payload.roles,
      },
      201,
    );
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
