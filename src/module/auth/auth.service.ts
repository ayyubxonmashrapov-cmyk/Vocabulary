import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import type { Response } from 'express';
import { PrismaService } from '../../core/config';
import { Crypt } from '../../infrastructure/lib/Crypt';
import { Token } from '../../infrastructure/lib/Token';
import { successRes } from '../../common/helper/success-response';
import { IPayload } from '../../common/interface/IPayload.interface';
import { SignInDto } from './dto/sign-in.dto';

@Injectable()
export class AuthService {
  constructor(private readonly db: PrismaService) {}

  async signIn(dto: SignInDto, res: Response) {
    const user = await this.db.user.findUnique({
      where: { username: dto.username },
      include: { roles: { include: { role: true } } },
    });
    const isMatchPass = await Crypt.compareData(
      dto.password,
      user ? user.password : '',
    );
    if (!user || !isMatchPass) {
      throw new BadRequestException("Username yoki parol xato");
    }
    const payload: IPayload = {
      sub: user.id,
      username: user.username,
      roles: user.roles.map((r) => r.role.title),
    };
    const { accessToken, refreshToken } = await Token.getToken(payload);
    Token.setCookie(res, accessToken, refreshToken);
    return successRes(
      {
        id: user.id,
        username: user.username,
        roles: payload.roles,
      },
      201,
    );
  }

  async refreshToken(refreshToken: string, res: Response) {
    const verifiedData = await Token.verifyToken(refreshToken, 'refresh');
    const user = await this.db.user.findUnique({
      where: { id: verifiedData.sub },
      include: { roles: { include: { role: true } } },
    });
    if (!user) {
      throw new BadRequestException('Tizimda bunday foydalanuvchi topilmadi');
    }
    // rollar o'zgargan bo'lishi mumkin, shuning uchun bazadan qayta olinadi
    const payload: IPayload = {
      sub: user.id,
      username: user.username,
      roles: user.roles.map((r) => r.role.title),
    };
    const { accessToken } = await Token.getToken(payload);
    Token.setCookie(res, accessToken);
    return successRes(
      {
        id: user.id,
        username: user.username,
        roles: payload.roles,
      },
      201,
    );
  }

  async signOut(refreshToken: string, res: Response) {
    await Token.verifyToken(refreshToken, 'refresh');
    Token.clearCookie(res);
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
        roles: { select: { role: { select: { title: true } } } },
      },
    });
    if (!user) {
      throw new NotFoundException('Foydalanuvchi topilmadi');
    }
    const { roles, ...rest } = user;
    return successRes({ ...rest, roles: roles.map((r) => r.role.title) });
  }
}
