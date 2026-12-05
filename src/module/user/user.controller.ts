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
  UseGuards,
} from '@nestjs/common';
import {
  ApiBadRequestResponse,
  ApiConflictResponse,
  ApiCreatedResponse,
  ApiNotFoundResponse,
  ApiOkResponse,
  ApiOperation,
  ApiTags,
} from '@nestjs/swagger';
import { AuthGuard } from '../../common/guard/jwt-auth.guard';
import { RolesGuard } from '../../common/guard/roles.guard';
import { PermissionGuard } from '../../common/guard/permission.guard';
import { RequirePermission } from '../../common/decorator/permission.decorator';
import { PERMISSIONS } from '../../common/helper/permissions';
import { AccessRoles } from '../../common/decorator/roles.decorator';
import { ApiAuth } from '../../common/decorator/api-auth.decorator';
import { CurrentUser } from '../../common/decorator/current-user.decorator';
import type { IPayload } from '../../common/interface/IPayload.interface';
import { Roles, SELF_ID } from '../../common/enum';
import { UserService } from './user.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { QueryUserDto } from './dto/query-user.dto';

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
  @RequirePermission(PERMISSIONS.USERS.CREATE)
  @Post()
  create(@Body() dto: CreateUserDto, @CurrentUser() currentUser: IPayload) {
    return this.userService.create(dto, currentUser.roles);
  }

  @ApiOperation({
    summary: "Foydalanuvchi ro'yxati (pagination, qidiruv, filter)",
  })
  @ApiOkResponse({
    description: 'items va meta (total, page, limit, totalPages)',
  })
  @ApiBadRequestResponse({ description: "Query parametrlari noto'g'ri" })
  @Get()
  findAll(@Query() query: QueryUserDto) {
    return this.userService.findAll(query);
  }

  @ApiOperation({
    summary: "Foydalanuvchini id bo'yicha olish (superadmin yoki o'zi)",
  })
  @ApiOkResponse({ description: "Foydalanuvchi ma'lumotlari" })
  @ApiNotFoundResponse({ description: 'Foydalanuvchi topilmadi' })
  @AccessRoles(Roles.SUPERADMIN, SELF_ID)
  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.userService.findOne(id);
  }

  @ApiOperation({ summary: 'Foydalanuvchini tahrirlash (permission kerak)' })
  @ApiOkResponse({ description: 'Foydalanuvchi yangilandi' })
  @ApiBadRequestResponse({ description: 'Validatsiya xatosi' })
  @ApiNotFoundResponse({
    description: "Foydalanuvchi yoki bog'langan yozuv topilmadi",
  })
  @ApiConflictResponse({ description: 'Foydalanuvchi allaqachon mavjud' })
  @RequirePermission(PERMISSIONS.USERS.UPDATE)
  @Patch(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateUserDto,
    @CurrentUser() currentUser: IPayload,
  ) {
    return this.userService.update(id, dto, currentUser.roles);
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
