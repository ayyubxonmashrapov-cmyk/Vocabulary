import { Body, Controller, Get, Post, Res, UseGuards } from '@nestjs/common';
import {
  ApiBadRequestResponse,
  ApiCreatedResponse,
  ApiOkResponse,
  ApiOperation,
  ApiTags,
  ApiUnauthorizedResponse,
} from '@nestjs/swagger';
import type { Response } from 'express';
import { AuthService } from './auth.service';
import { SignInDto } from './dto/sign-in.dto';
import { RefreshToken } from '../../common/decorator/get-cookie.decorator';
import { UserId } from '../../common/decorator/current-user.decorator';
import { AuthGuard } from '../../common/guard/jwt-auth.guard';

@ApiTags('Auth')
@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @ApiOperation({ summary: 'Username va parol bilan tizimga kirish' })
  @ApiCreatedResponse({
    description: 'accessToken va refreshToken cookie ga yoziladi',
  })
  @ApiBadRequestResponse({ description: 'Username yoki parol xato' })
  @Post('signin')
  signIn(@Body() dto: SignInDto, @Res({ passthrough: true }) res: Response) {
    return this.authService.signIn(dto, res);
  }

  @ApiOperation({ summary: 'Refresh token orqali yangi access token olish' })
  @ApiCreatedResponse({ description: 'Yangi accessToken cookie ga yoziladi' })
  @ApiUnauthorizedResponse({ description: 'Refresh token yaroqsiz yoki yo\'q' })
  @Post('refresh')
  refreshToken(
    @RefreshToken() refreshToken: string,
    @Res({ passthrough: true }) res: Response,
  ) {
    return this.authService.refreshToken(refreshToken, res);
  }

  @ApiOperation({ summary: 'Tizimdan chiqish (cookie larni tozalash)' })
  @ApiCreatedResponse({ description: 'Cookie lar o\'chirildi' })
  @ApiUnauthorizedResponse({ description: 'Refresh token yaroqsiz yoki yo\'q' })
  @Post('signout')
  signOut(
    @RefreshToken() refreshToken: string,
    @Res({ passthrough: true }) res: Response,
  ) {
    return this.authService.signOut(refreshToken, res);
  }

  @ApiOperation({ summary: 'Joriy foydalanuvchi ma\'lumotlari' })
  @ApiOkResponse({ description: 'Foydalanuvchi profili va rollari' })
  @ApiUnauthorizedResponse({ description: 'Access token yaroqsiz yoki yo\'q' })
  @UseGuards(AuthGuard)
  @Get('me')
  me(@UserId() userId: number) {
    return this.authService.me(userId);
  }
}
