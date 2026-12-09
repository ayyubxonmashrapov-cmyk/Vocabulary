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
import { PropertyCategoryService } from './property-category.service';
import { CreatePropertyCategoryDto } from './dto/create-property-category.dto';
import { UpdatePropertyCategoryDto } from './dto/update-property-category.dto';
import { QueryPropertyCategoryDto } from './dto/query-property-category.dto';

@ApiTags('Property categories')
@ApiAuth()
@UseGuards(AuthGuard, RolesGuard, PermissionGuard)
@Controller('property-categories')
export class PropertyCategoryController {
  constructor(
    private readonly propertyCategoryService: PropertyCategoryService,
  ) {}

  @ApiOperation({
    summary: 'Xususiyat kategoriyasi yaratish (permission kerak)',
  })
  @ApiCreatedResponse({ description: 'Xususiyat kategoriyasi yaratildi' })
  @ApiBadRequestResponse({ description: 'Validatsiya xatosi' })
  @ApiNotFoundResponse({ description: "Bog'langan yozuv topilmadi" })
  @ApiConflictResponse({
    description: 'Xususiyat kategoriyasi allaqachon mavjud',
  })
  @RequirePermission(PERMISSIONS.PROPERTY_CATEGORIES.CREATE)
  @Post()
  create(@Body() dto: CreatePropertyCategoryDto) {
    return this.propertyCategoryService.create(dto);
  }

  @ApiOperation({
    summary: "Xususiyat kategoriyasi ro'yxati (pagination, qidiruv, filter)",
  })
  @ApiOkResponse({
    description: 'items va meta (total, page, limit, totalPages)',
  })
  @ApiBadRequestResponse({ description: "Query parametrlari noto'g'ri" })
  @Get()
  findAll(@Query() query: QueryPropertyCategoryDto) {
    return this.propertyCategoryService.findAll(query);
  }

  @ApiOperation({ summary: "Xususiyat kategoriyasini id bo'yicha olish" })
  @ApiOkResponse({ description: "Xususiyat kategoriyasi ma'lumotlari" })
  @ApiNotFoundResponse({ description: 'Xususiyat kategoriyasi topilmadi' })
  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.propertyCategoryService.findOne(id);
  }

  @ApiOperation({
    summary: 'Xususiyat kategoriyasini tahrirlash (permission kerak)',
  })
  @ApiOkResponse({ description: 'Xususiyat kategoriyasi yangilandi' })
  @ApiBadRequestResponse({ description: 'Validatsiya xatosi' })
  @ApiNotFoundResponse({
    description: "Xususiyat kategoriyasi yoki bog'langan yozuv topilmadi",
  })
  @ApiConflictResponse({
    description: 'Xususiyat kategoriyasi allaqachon mavjud',
  })
  @RequirePermission(PERMISSIONS.PROPERTY_CATEGORIES.UPDATE)
  @Patch(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdatePropertyCategoryDto,
  ) {
    return this.propertyCategoryService.update(id, dto);
  }

  @ApiOperation({
    summary: "Xususiyat kategoriyasini o'chirish (permission kerak)",
  })
  @ApiOkResponse({ description: "Xususiyat kategoriyasi o'chirildi" })
  @ApiNotFoundResponse({ description: 'Xususiyat kategoriyasi topilmadi' })
  @RequirePermission(PERMISSIONS.PROPERTY_CATEGORIES.DELETE)
  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.propertyCategoryService.remove(id);
  }
}
