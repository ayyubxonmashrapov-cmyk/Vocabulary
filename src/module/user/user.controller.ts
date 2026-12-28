import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  Query,
  UploadedFile,
  UseGuards,
  UseInterceptors,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import {
  ApiBadRequestResponse,
  ApiBody,
  ApiConflictResponse,
  ApiConsumes,
  ApiCreatedResponse,
  ApiForbiddenResponse,
  ApiNotFoundResponse,
  ApiOkResponse,
  ApiOperation,
  ApiPayloadTooLargeResponse,
  ApiTags,
} from '@nestjs/swagger';
import { AuthGuard } from '../../common/guard/jwt-auth.guard';
import { RolesGuard } from '../../common/guard/roles.guard';
import { PermissionGuard } from '../../common/guard/permission.guard';
import { RequirePermission } from '../../common/decorator/permission.decorator';
import { PERMISSIONS } from '../../common/helper/permissions';
import { ApiAuth } from '../../common/decorator/api-auth.decorator';
import { OptionalRefreshToken } from '../../common/decorator/get-cookie.decorator';
import {
  CurrentUser,
  UserId,
} from '../../common/decorator/current-user.decorator';
import type { IPayload } from '../../common/interface/IPayload.interface';
import { UserService } from './user.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { QueryUserDto } from './dto/query-user.dto';
import { UpdateMeDto } from './dto/update-me.dto';
import { ChangePasswordDto } from './dto/change-password.dto';
import {
  AVATAR_FIELD,
  AVATAR_MAX_SIZE,
  avatarUploadOptions,
} from './avatar-upload';

@ApiTags('Users')
@ApiAuth()
@UseGuards(AuthGuard, RolesGuard, PermissionGuard)
@Controller('users')
export class UserController {
  constructor(private readonly userService: UserService) {}

  @ApiOperation({ summary: 'Foydalanuvchi yaratish (permission kerak)' })
  @ApiCreatedResponse({ description: 'Foydalanuvchi yaratildi' })
  @ApiBadRequestResponse({ description: 'Validatsiya xatosi' })
  @ApiNotFoundResponse({ description: "Bog'langan yozuv topilmadi" })
  @ApiConflictResponse({ description: 'Foydalanuvchi allaqachon mavjud' })
  @ApiForbiddenResponse({
    description: 'roleIds uchun user-roles:create + user-roles:delete kerak',
  })
  @RequirePermission(PERMISSIONS.USERS.CREATE)
  @Post()
  create(@Body() dto: CreateUserDto, @CurrentUser() currentUser: IPayload) {
    return this.userService.create(dto, currentUser);
  }

  // ---------- Self-service: ':id' route'laridan OLDIN e'lon qilinadi ----------

  @ApiOperation({ summary: "O'z profilim (rollar bilan)" })
  @ApiOkResponse({ description: "Joriy foydalanuvchi ma'lumotlari" })
  @ApiNotFoundResponse({ description: 'Foydalanuvchi topilmadi' })
  @Get('me')
  getMe(@UserId() userId: number) {
    return this.userService.getMe(userId);
  }

  @ApiOperation({
    summary:
      "O'z profilimni tahrirlash (password, rol va rasm bundan mustasno)",
  })
  @ApiOkResponse({ description: 'Profil yangilandi' })
  @ApiBadRequestResponse({ description: 'Validatsiya xatosi' })
  @ApiConflictResponse({ description: 'username band' })
  @Patch('me')
  updateMe(@UserId() userId: number, @Body() dto: UpdateMeDto) {
    return this.userService.updateMe(userId, dto);
  }

  @ApiOperation({
    summary:
      "O'z parolimni o'zgartirish (boshqa qurilmalardagi sessiyalar yakunlanadi)",
  })
  @ApiOkResponse({
    description:
      "Parol o'zgartirildi. Joriy sessiya (refreshToken cookie) saqlanadi, qolganlari bekor qilinadi; cookie bo'lmasa barcha sessiyalar bekor qilinadi. data: { message, revokedCount }",
  })
  @ApiBadRequestResponse({
    description:
      "Eski parol noto'g'ri, yangi parol eski bilan bir xil yoki validatsiya xatosi",
  })
  @Patch('me/password')
  changePassword(
    @UserId() userId: number,
    @Body() dto: ChangePasswordDto,
    @OptionalRefreshToken() refreshToken: string | undefined,
  ) {
    return this.userService.changePassword(userId, dto, refreshToken);
  }

  @ApiOperation({
    summary: 'Profil rasmini yuklash (jpeg/png/webp, maks. 2MB)',
  })
  @ApiConsumes('multipart/form-data')
  @ApiBody({
    schema: {
      type: 'object',
      required: [AVATAR_FIELD],
      properties: {
        [AVATAR_FIELD]: { type: 'string', format: 'binary' },
      },
    },
  })
  @ApiCreatedResponse({
    description: 'Rasm yuklandi, profileImage = /uploads/avatars/<fayl>',
  })
  @ApiBadRequestResponse({
    description: "Fayl yo'q yoki formati noto'g'ri (faqat jpeg, png, webp)",
  })
  @ApiPayloadTooLargeResponse({
    description: `Fayl hajmi ${AVATAR_MAX_SIZE / 1024 / 1024}MB dan katta`,
  })
  @UseInterceptors(FileInterceptor(AVATAR_FIELD, avatarUploadOptions))
  @Post('me/avatar')
  uploadAvatar(
    @UserId() userId: number,
    @UploadedFile() file?: Express.Multer.File,
  ) {
    return this.userService.uploadAvatar(userId, file);
  }

  @ApiOperation({ summary: "Profil rasmini o'chirish" })
  @ApiOkResponse({ description: "Rasm o'chirildi, profileImage = null" })
  @ApiNotFoundResponse({ description: 'Profil rasmi mavjud emas' })
  @Delete('me/avatar')
  removeAvatar(@UserId() userId: number) {
    return this.userService.removeAvatar(userId);
  }

  // ---------- Admin ----------

  @ApiOperation({
    summary: "Foydalanuvchi ro'yxati (pagination, qidiruv, filter)",
  })
  @ApiOkResponse({
    description: 'items va meta (total, page, limit, totalPages)',
  })
  @ApiBadRequestResponse({ description: "Query parametrlari noto'g'ri" })
  @RequirePermission(PERMISSIONS.USERS.READ)
  @Get()
  findAll(@Query() query: QueryUserDto) {
    return this.userService.findAll(query);
  }

  @ApiOperation({
    summary:
      "Foydalanuvchini id bo'yicha olish (o'zi yoki users:read permissioni borlar)",
  })
  @ApiOkResponse({ description: "Foydalanuvchi ma'lumotlari" })
  @ApiNotFoundResponse({ description: 'Foydalanuvchi topilmadi' })
  @Get(':id')
  findOne(
    @Param('id', ParseIntPipe) id: number,
    @CurrentUser() currentUser: IPayload,
  ) {
    return this.userService.findOne(id, currentUser);
  }

  @ApiOperation({ summary: 'Foydalanuvchini tahrirlash (permission kerak)' })
  @ApiOkResponse({
    description:
      'Foydalanuvchi yangilandi. password berilsa foydalanuvchining barcha sessiyalari bekor qilinadi',
  })
  @ApiBadRequestResponse({ description: 'Validatsiya xatosi' })
  @ApiNotFoundResponse({
    description: "Foydalanuvchi yoki bog'langan yozuv topilmadi",
  })
  @ApiConflictResponse({ description: 'Foydalanuvchi allaqachon mavjud' })
  @ApiForbiddenResponse({
    description:
      "roleIds uchun user-roles:create + user-roles:delete kerak; o'z rollarini o'zgartirib bo'lmaydi",
  })
  @RequirePermission(PERMISSIONS.USERS.UPDATE)
  @Patch(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateUserDto,
    @CurrentUser() currentUser: IPayload,
  ) {
    return this.userService.update(id, dto, currentUser);
  }

  @ApiOperation({ summary: "Foydalanuvchini o'chirish (permission kerak)" })
  @ApiOkResponse({ description: "Foydalanuvchi o'chirildi" })
  @ApiNotFoundResponse({ description: 'Foydalanuvchi topilmadi' })
  @ApiBadRequestResponse({ description: "O'zini o'chirib bo'lmaydi" })
  @RequirePermission(PERMISSIONS.USERS.DELETE)
  @Delete(':id')
  remove(
    @Param('id', ParseIntPipe) id: number,
    @CurrentUser() currentUser: IPayload,
  ) {
    return this.userService.remove(id, currentUser);
  }
}
