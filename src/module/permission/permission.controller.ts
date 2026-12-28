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
import { PermissionService } from './permission.service';
import { CreatePermissionDto } from './dto/create-permission.dto';
import { UpdatePermissionDto } from './dto/update-permission.dto';
import { QueryPermissionDto } from './dto/query-permission.dto';

@ApiTags('Permissions')
@ApiAuth()
@UseGuards(AuthGuard, RolesGuard, PermissionGuard)
@Controller('permissions')
export class PermissionController {
  constructor(private readonly permissionService: PermissionService) {}

  @ApiOperation({ summary: 'Ruxsat yaratish (permission kerak)' })
  @ApiCreatedResponse({ description: 'Ruxsat yaratildi' })
  @ApiBadRequestResponse({ description: 'Validatsiya xatosi' })
  @ApiConflictResponse({ description: 'Ruxsat allaqachon mavjud' })
  @RequirePermission(PERMISSIONS.PERMISSIONS.CREATE)
  @Post()
  create(@Body() dto: CreatePermissionDto) {
    return this.permissionService.create(dto);
  }

  @ApiOperation({ summary: "Ruxsat ro'yxati (pagination, qidiruv, filter)" })
  @ApiOkResponse({
    description: 'items va meta (total, page, limit, totalPages)',
  })
  @ApiBadRequestResponse({ description: "Query parametrlari noto'g'ri" })
  @Get()
  findAll(@Query() query: QueryPermissionDto) {
    return this.permissionService.findAll(query);
  }

  @ApiOperation({ summary: "Ruxsatni id bo'yicha olish" })
  @ApiOkResponse({ description: "Ruxsat ma'lumotlari" })
  @ApiNotFoundResponse({ description: 'Ruxsat topilmadi' })
  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.permissionService.findOne(id);
  }

  @ApiOperation({ summary: 'Ruxsatni tahrirlash (permission kerak)' })
  @ApiOkResponse({ description: 'Ruxsat yangilandi' })
  @ApiBadRequestResponse({ description: 'Validatsiya xatosi' })
  @ApiNotFoundResponse({
    description: "Ruxsat yoki bog'langan yozuv topilmadi",
  })
  @ApiConflictResponse({ description: 'Ruxsat allaqachon mavjud' })
  @RequirePermission(PERMISSIONS.PERMISSIONS.UPDATE)
  @Patch(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdatePermissionDto,
  ) {
    return this.permissionService.update(id, dto);
  }

  @ApiOperation({ summary: "Ruxsatni o'chirish (permission kerak)" })
  @ApiOkResponse({ description: "Ruxsat o'chirildi" })
  @ApiNotFoundResponse({ description: 'Ruxsat topilmadi' })
  @RequirePermission(PERMISSIONS.PERMISSIONS.DELETE)
  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.permissionService.remove(id);
  }
}
