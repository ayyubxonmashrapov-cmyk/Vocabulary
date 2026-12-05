import { Module } from '@nestjs/common';
import { AuthController } from './auth.controller';
import { AuthService } from './auth.service';
import { APP_GUARD } from '@nestjs/core';
import { AuthGuard } from '../../common/guard/jwt-auth.guard';

@Module({
  controllers: [AuthController],
  providers: [
    AuthService,
  ],
})
export class AuthModule {}
