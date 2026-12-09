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
import { RoleService } from './role.service';
import { CreateRoleDto } from './dto/create-role.dto';
import { UpdateRoleDto } from './dto/update-role.dto';
import { QueryRoleDto } from './dto/query-role.dto';

@ApiTags('Roles')
@ApiAuth()
@UseGuards(AuthGuard, RolesGuard, PermissionGuard)
@Controller('roles')
export class RoleController {
  constructor(private readonly roleService: RoleService) {}

  @ApiOperation({ summary: 'Rol yaratish (permission kerak)' })
  @ApiCreatedResponse({ description: 'Rol yaratildi' })
  @ApiBadRequestResponse({ description: 'Validatsiya xatosi' })
  @ApiConflictResponse({ description: 'Rol allaqachon mavjud' })
  @RequirePermission(PERMISSIONS.ROLES.CREATE)
  @Post()
  create(@Body() dto: CreateRoleDto) {
    return this.roleService.create(dto);
  }

  @ApiOperation({
    summary: "Rol ro'yxati (pagination, qidiruv, filter)",
    description:
      'Har bir element: rol maydonlari va _count { users, permissions } (biriktirilgan foydalanuvchilar va permissionlar soni)',
  })
  @ApiOkResponse({
    description:
      'items (_count { users, permissions } bilan) va meta (total, page, limit, totalPages)',
  })
  @ApiBadRequestResponse({ description: "Query parametrlari noto'g'ri" })
  @Get()
  findAll(@Query() query: QueryRoleDto) {
    return this.roleService.findAll(query);
  }

  @ApiOperation({ summary: 'Rolni id boyicha olish' })
  @ApiOkResponse({ description: 'Rol malumotlari' })
  @ApiNotFoundResponse({ description: 'Rol topilmadi' })
  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.roleService.findOne(id);
  }

  @ApiOperation({ summary: 'Rolni tahrirlash (permission kerak)' })
  @ApiOkResponse({ description: 'Rol yangilandi' })
  @ApiBadRequestResponse({ description: 'Validatsiya xatosi' })
  @ApiNotFoundResponse({ description: "Rol yoki bog'langan yozuv topilmadi" })
  @ApiConflictResponse({ description: 'Rol allaqachon mavjud' })
  @RequirePermission(PERMISSIONS.ROLES.UPDATE)
  @Patch(':id')
  update(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdateRoleDto) {
    return this.roleService.update(id, dto);
  }

  @ApiOperation({ summary: "Rolni o'chirish (permission kerak)" })
  @ApiOkResponse({ description: "Rol o'chirildi" })
  @ApiNotFoundResponse({ description: 'Rol topilmadi' })
  @RequirePermission(PERMISSIONS.ROLES.DELETE)
  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.roleService.remove(id);
  }
}
