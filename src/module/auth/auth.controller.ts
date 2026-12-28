import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  ParseUUIDPipe,
  Post,
  Req,
  Res,
  UseGuards,
} from '@nestjs/common';
import {
  ApiBadRequestResponse,
  ApiConflictResponse,
  ApiCookieAuth,
  ApiCreatedResponse,
  ApiNotFoundResponse,
  ApiOkResponse,
  ApiOperation,
  ApiTags,
  ApiUnauthorizedResponse,
} from '@nestjs/swagger';
import type { Request, Response } from 'express';
import { AuthService } from './auth.service';
import { SignInDto } from './dto/sign-in.dto';
import { SignUpDto } from './dto/sign-up.dto';
import {
  OptionalRefreshToken,
  RefreshToken,
} from '../../common/decorator/get-cookie.decorator';
import { UserId } from '../../common/decorator/current-user.decorator';
import { RateLimit } from '../../common/decorator/rate-limit.decorator';
import { AuthGuard } from '../../common/guard/jwt-auth.guard';

const MINUTE_MS = 60 * 1000;

@ApiTags('Auth')
@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @ApiOperation({
    summary: "Ro'yxatdan o'tish (rolsiz foydalanuvchi yaratiladi)",
  })
  @ApiCreatedResponse({
    description:
      'Foydalanuvchi yaratildi; accessToken va refreshToken cookie ga yoziladi. data: { id, username, roles: [] }',
  })
  @ApiBadRequestResponse({ description: 'Validatsiya xatosi' })
  @ApiConflictResponse({ description: 'Username band' })
  @RateLimit({ limit: 30, windowMs: 60 * MINUTE_MS })
  @Post('signup')
  signUp(
    @Body() dto: SignUpDto,
    @Req() req: Request,
    @Res({ passthrough: true }) res: Response,
  ) {
    return this.authService.signUp(dto, req, res);
  }

  @ApiOperation({ summary: 'Username va parol bilan tizimga kirish' })
  @ApiCreatedResponse({
    description:
      'accessToken va refreshToken cookie ga yoziladi. data: { id, username, roles }',
  })
  @ApiBadRequestResponse({ description: 'Validatsiya xatosi' })
  @ApiUnauthorizedResponse({ description: 'Username yoki parol xato' })
  @RateLimit(
    { limit: 10, windowMs: 15 * MINUTE_MS, bodyField: 'username' },
    // Bitta IP ortida ko'p odam bo'lishi mumkin (ofis, sinf), shuning uchun kengroq
    { limit: 100, windowMs: 15 * MINUTE_MS },
  )
  @Post('signin')
  signIn(
    @Body() dto: SignInDto,
    @Req() req: Request,
    @Res({ passthrough: true }) res: Response,
  ) {
    return this.authService.signIn(dto, req, res);
  }

  @ApiOperation({
    summary:
      'Refresh token orqali yangi access va refresh token olish (rotation)',
  })
  @ApiCookieAuth('refreshToken')
  @ApiCreatedResponse({
    description:
      "Yangi accessToken va refreshToken cookie ga yoziladi; rollar DB dan qayta o'qiladi. data: { id, username, roles }",
  })
  @ApiUnauthorizedResponse({
    description:
      "Refresh token yaroqsiz yoki yo'q, sessiya yakunlangan yoki foydalanuvchi o'chirilgan. " +
      "Almashtirilganiga 10 soniyadan oshgan refresh token qayta yuborilsa (reuse), foydalanuvchining barcha sessiyalari bekor qilinadi. Har ikkala holatda cookie lar o'chiriladi",
  })
  @Post('refresh')
  refreshToken(
    @RefreshToken() refreshToken: string,
    @Req() req: Request,
    @Res({ passthrough: true }) res: Response,
  ) {
    return this.authService.refreshToken(refreshToken, req, res);
  }

  @ApiOperation({
    summary:
      'Tizimdan chiqish (joriy sessiyani bekor qilish va cookie larni tozalash)',
  })
  @ApiCookieAuth('refreshToken')
  @ApiOkResponse({
    description:
      "Joriy sessiya bekor qilindi va cookie lar o'chirildi (refresh token yaroqsiz yoki yo'q bo'lsa ham 200)",
  })
  @HttpCode(HttpStatus.OK)
  @Post('signout')
  signOut(
    @OptionalRefreshToken() refreshToken: string | undefined,
    @Res({ passthrough: true }) res: Response,
  ) {
    return this.authService.signOut(refreshToken, res);
  }

  @ApiOperation({
    summary: 'Barcha qurilmalardan chiqish (barcha sessiyalarni bekor qilish)',
  })
  @ApiCookieAuth('accessToken')
  @ApiOkResponse({
    description:
      "Barcha sessiyalar bekor qilindi, cookie lar o'chirildi. data: { message, revokedCount }",
  })
  @ApiUnauthorizedResponse({ description: "Access token yaroqsiz yoki yo'q" })
  @HttpCode(HttpStatus.OK)
  @UseGuards(AuthGuard)
  @Post('signout-all')
  signOutAll(
    @UserId() userId: number,
    @Res({ passthrough: true }) res: Response,
  ) {
    return this.authService.signOutAll(userId, res);
  }

  @ApiOperation({ summary: 'Mening faol sessiyalarim (qurilmalar)' })
  @ApiCookieAuth('accessToken')
  @ApiOkResponse({
    description:
      "Faol sessiyalar ro'yxati (yangilari birinchi). data: [{ id, createdAt, expiresAt, userAgent, ip, current }]",
  })
  @ApiUnauthorizedResponse({ description: "Access token yaroqsiz yoki yo'q" })
  @UseGuards(AuthGuard)
  @Get('sessions')
  sessions(
    @UserId() userId: number,
    @OptionalRefreshToken() refreshToken: string | undefined,
  ) {
    return this.authService.sessions(userId, refreshToken);
  }

  @ApiOperation({
    summary:
      "O'z sessiyalaringizdan birini bekor qilish (qurilmadan chiqarish)",
  })
  @ApiCookieAuth('accessToken')
  @ApiOkResponse({
    description:
      "Sessiya bekor qilindi (joriy sessiya bo'lsa cookie lar ham o'chiriladi)",
  })
  @ApiBadRequestResponse({ description: "id UUID formatida bo'lishi kerak" })
  @ApiUnauthorizedResponse({ description: "Access token yaroqsiz yoki yo'q" })
  @ApiNotFoundResponse({
    description:
      'Sessiya topilmadi (sizga tegishli emas yoki allaqachon yakunlangan)',
  })
  @UseGuards(AuthGuard)
  @Delete('sessions/:id')
  revokeSession(
    @UserId() userId: number,
    @Param('id', ParseUUIDPipe) id: string,
    @OptionalRefreshToken() refreshToken: string | undefined,
    @Res({ passthrough: true }) res: Response,
  ) {
    return this.authService.revokeSession(userId, id, refreshToken, res);
  }

  @ApiOperation({ summary: "Joriy foydalanuvchi ma'lumotlari" })
  @ApiCookieAuth('accessToken')
  @ApiOkResponse({
    description:
      'Foydalanuvchi profili, rollari va samarali permission lari ("resource:action" ko\'rinishida)',
  })
  @ApiUnauthorizedResponse({ description: "Access token yaroqsiz yoki yo'q" })
  @ApiNotFoundResponse({ description: 'Foydalanuvchi topilmadi' })
  @UseGuards(AuthGuard)
  @Get('me')
  me(@UserId() userId: number) {
    return this.authService.me(userId);
  }
}
