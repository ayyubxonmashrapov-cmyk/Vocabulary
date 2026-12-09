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
import { RolePermissionService } from './role-permission.service';
import { CreateRolePermissionDto } from './dto/create-role-permission.dto';
import { QueryRolePermissionDto } from './dto/query-role-permission.dto';

@ApiTags('Role permissions')
@ApiAuth()
@UseGuards(AuthGuard, RolesGuard, PermissionGuard)
@Controller('role-permissions')
export class RolePermissionController {
  constructor(private readonly rolePermissionService: RolePermissionService) {}

  @ApiOperation({ summary: "Rol ruxsati bog'lash (permission kerak)" })
  @ApiCreatedResponse({ description: "Bog'lanish yaratildi" })
  @ApiBadRequestResponse({ description: 'Validatsiya xatosi' })
  @ApiNotFoundResponse({ description: "Bog'lanadigan yozuv topilmadi" })
  @ApiConflictResponse({ description: "Bu bog'lanish allaqachon mavjud" })
  @RequirePermission(PERMISSIONS.ROLE_PERMISSIONS.CREATE)
  @Post()
  create(
    @Body() dto: CreateRolePermissionDto,
    @CurrentUser() currentUser: IPayload,
  ) {
    return this.rolePermissionService.create(dto, currentUser);
  }

  @ApiOperation({
    summary: "Rol ruxsati ro'yxati (roleId / permissionId bo'yicha filter)",
  })
  @ApiOkResponse({
    description: 'items va meta (total, page, limit, totalPages)',
  })
  @ApiBadRequestResponse({ description: "Query parametrlari noto'g'ri" })
  @Get()
  findAll(@Query() query: QueryRolePermissionDto) {
    return this.rolePermissionService.findAll(query);
  }

  @ApiOperation({ summary: "Rol ruxsatini kalit juftligi bo'yicha olish" })
  @ApiOkResponse({ description: "Bog'lanish ma'lumotlari" })
  @ApiNotFoundResponse({ description: "Bog'lanish topilmadi" })
  @Get(':roleId/:permissionId')
  findOne(
    @Param('roleId', ParseIntPipe) roleId: number,
    @Param('permissionId', ParseIntPipe) permissionId: number,
  ) {
    return this.rolePermissionService.findOne(roleId, permissionId);
  }

  @ApiOperation({ summary: "Rol ruxsatini o'chirish (permission kerak)" })
  @ApiOkResponse({ description: "Bog'lanish o'chirildi" })
  @ApiNotFoundResponse({ description: "Bog'lanish topilmadi" })
  @RequirePermission(PERMISSIONS.ROLE_PERMISSIONS.DELETE)
  @Delete(':roleId/:permissionId')
  remove(
    @Param('roleId', ParseIntPipe) roleId: number,
    @Param('permissionId', ParseIntPipe) permissionId: number,
    @CurrentUser() currentUser: IPayload,
  ) {
    return this.rolePermissionService.remove(roleId, permissionId, currentUser);
  }
}
