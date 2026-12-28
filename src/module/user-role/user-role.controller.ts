import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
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
import { UserRoleService } from './user-role.service';
import { CreateUserRoleDto } from './dto/create-user-role.dto';
import { QueryUserRoleDto } from './dto/query-user-role.dto';

@ApiTags('User roles')
@ApiAuth()
@UseGuards(AuthGuard, RolesGuard, PermissionGuard)
@Controller('user-roles')
export class UserRoleController {
  constructor(private readonly userRoleService: UserRoleService) {}

  @ApiOperation({ summary: "Foydalanuvchi roli bog'lash (permission kerak)" })
  @ApiCreatedResponse({ description: "Bog'lanish yaratildi" })
  @ApiBadRequestResponse({ description: 'Validatsiya xatosi' })
  @ApiNotFoundResponse({ description: "Bog'lanadigan yozuv topilmadi" })
  @ApiConflictResponse({ description: "Bu bog'lanish allaqachon mavjud" })
  @RequirePermission(PERMISSIONS.USER_ROLES.CREATE)
  @Post()
  create(@Body() dto: CreateUserRoleDto, @CurrentUser() currentUser: IPayload) {
    return this.userRoleService.create(dto, currentUser);
  }

  @ApiOperation({
    summary:
      "Foydalanuvchi roli ro'yxati (userId / roleId bo'yicha filter, users:read kerak)",
  })
  @ApiOkResponse({
    description: 'items va meta (total, page, limit, totalPages)',
  })
  @ApiBadRequestResponse({ description: "Query parametrlari noto'g'ri" })
  @RequirePermission(PERMISSIONS.USERS.READ)
  @Get()
  findAll(@Query() query: QueryUserRoleDto) {
    return this.userRoleService.findAll(query);
  }

  @ApiOperation({
    summary:
      "Foydalanuvchi rolini kalit juftligi bo'yicha olish (users:read kerak)",
  })
  @ApiOkResponse({ description: "Bog'lanish ma'lumotlari" })
  @ApiNotFoundResponse({ description: "Bog'lanish topilmadi" })
  @RequirePermission(PERMISSIONS.USERS.READ)
  @Get(':userId/:roleId')
  findOne(
    @Param('userId', ParseIntPipe) userId: number,
    @Param('roleId', ParseIntPipe) roleId: number,
  ) {
    return this.userRoleService.findOne(userId, roleId);
  }

  @ApiOperation({
    summary: "Foydalanuvchi rolini o'chirish (permission kerak)",
  })
  @ApiOkResponse({ description: "Bog'lanish o'chirildi" })
  @ApiNotFoundResponse({ description: "Bog'lanish topilmadi" })
  @RequirePermission(PERMISSIONS.USER_ROLES.DELETE)
  @Delete(':userId/:roleId')
  remove(
    @Param('userId', ParseIntPipe) userId: number,
    @Param('roleId', ParseIntPipe) roleId: number,
    @CurrentUser() currentUser: IPayload,
  ) {
    return this.userRoleService.remove(userId, roleId, currentUser);
  }
}
