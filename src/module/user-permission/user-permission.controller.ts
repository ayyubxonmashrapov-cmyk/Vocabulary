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
import { ApiAuth } from '../../common/decorator/api-auth.decorator';
import { CurrentUser } from '../../common/decorator/current-user.decorator';
import type { IPayload } from '../../common/interface/IPayload.interface';
import { UserPermissionService } from './user-permission.service';
import { CreateUserPermissionDto } from './dto/create-user-permission.dto';
import { UpdateUserPermissionDto } from './dto/update-user-permission.dto';
import { QueryUserPermissionDto } from './dto/query-user-permission.dto';

@ApiTags('User permissions')
@ApiAuth()
@UseGuards(AuthGuard, RolesGuard, PermissionGuard)
@Controller('user-permissions')
export class UserPermissionController {
  constructor(private readonly userPermissionService: UserPermissionService) {}

  @ApiOperation({
    summary: "Foydalanuvchi ruxsati bog'lash (permission kerak)",
  })
  @ApiCreatedResponse({ description: "Bog'lanish yaratildi" })
  @ApiBadRequestResponse({ description: 'Validatsiya xatosi' })
  @ApiNotFoundResponse({ description: "Bog'lanadigan yozuv topilmadi" })
  @ApiConflictResponse({ description: "Bu bog'lanish allaqachon mavjud" })
  @RequirePermission(PERMISSIONS.USER_PERMISSIONS.CREATE)
  @Post()
  create(
    @Body() dto: CreateUserPermissionDto,
    @CurrentUser() currentUser: IPayload,
  ) {
    return this.userPermissionService.create(dto, currentUser);
  }

  @ApiOperation({
    summary:
      "Foydalanuvchi ruxsati ro'yxati (userId / permissionId bo'yicha filter, users:read kerak)",
  })
  @ApiOkResponse({
    description: 'items va meta (total, page, limit, totalPages)',
  })
  @ApiBadRequestResponse({ description: "Query parametrlari noto'g'ri" })
  @RequirePermission(PERMISSIONS.USERS.READ)
  @Get()
  findAll(@Query() query: QueryUserPermissionDto) {
    return this.userPermissionService.findAll(query);
  }

  @ApiOperation({
    summary:
      "Foydalanuvchi ruxsatini kalit juftligi bo'yicha olish (users:read kerak)",
  })
  @ApiOkResponse({ description: "Bog'lanish ma'lumotlari" })
  @ApiNotFoundResponse({ description: "Bog'lanish topilmadi" })
  @RequirePermission(PERMISSIONS.USERS.READ)
  @Get(':userId/:permissionId')
  findOne(
    @Param('userId', ParseIntPipe) userId: number,
    @Param('permissionId', ParseIntPipe) permissionId: number,
  ) {
    return this.userPermissionService.findOne(userId, permissionId);
  }

  @ApiOperation({
    summary: 'Foydalanuvchi ruxsatini tahrirlash (permission kerak)',
  })
  @ApiOkResponse({ description: 'Foydalanuvchi ruxsati yangilandi' })
  @ApiBadRequestResponse({ description: 'Validatsiya xatosi' })
  @ApiNotFoundResponse({ description: 'Foydalanuvchi ruxsati topilmadi' })
  @RequirePermission(PERMISSIONS.USER_PERMISSIONS.UPDATE)
  @Patch(':userId/:permissionId')
  update(
    @Param('userId', ParseIntPipe) userId: number,
    @Param('permissionId', ParseIntPipe) permissionId: number,
    @Body() dto: UpdateUserPermissionDto,
    @CurrentUser() currentUser: IPayload,
  ) {
    return this.userPermissionService.update(
      userId,
      permissionId,
      dto,
      currentUser,
    );
  }

  @ApiOperation({
    summary: "Foydalanuvchi ruxsatini o'chirish (permission kerak)",
  })
  @ApiOkResponse({ description: "Bog'lanish o'chirildi" })
  @ApiNotFoundResponse({ description: "Bog'lanish topilmadi" })
  @RequirePermission(PERMISSIONS.USER_PERMISSIONS.DELETE)
  @Delete(':userId/:permissionId')
  remove(
    @Param('userId', ParseIntPipe) userId: number,
    @Param('permissionId', ParseIntPipe) permissionId: number,
    @CurrentUser() currentUser: IPayload,
  ) {
    return this.userPermissionService.remove(userId, permissionId, currentUser);
  }
}
