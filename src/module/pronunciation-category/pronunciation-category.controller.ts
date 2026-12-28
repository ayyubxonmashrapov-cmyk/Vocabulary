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
import { PronunciationCategoryService } from './pronunciation-category.service';
import { CreatePronunciationCategoryDto } from './dto/create-pronunciation-category.dto';
import { UpdatePronunciationCategoryDto } from './dto/update-pronunciation-category.dto';
import { QueryPronunciationCategoryDto } from './dto/query-pronunciation-category.dto';

@ApiTags('Pronunciation categories')
@ApiAuth()
@UseGuards(AuthGuard, RolesGuard, PermissionGuard)
@Controller('pronunciation-categories')
export class PronunciationCategoryController {
  constructor(
    private readonly pronunciationCategoryService: PronunciationCategoryService,
  ) {}

  @ApiOperation({
    summary: 'Talaffuz kategoriyasi yaratish (permission kerak)',
  })
  @ApiCreatedResponse({ description: 'Talaffuz kategoriyasi yaratildi' })
  @ApiBadRequestResponse({ description: 'Validatsiya xatosi' })
  @ApiNotFoundResponse({ description: "Bog'langan yozuv topilmadi" })
  @ApiConflictResponse({
    description: 'Talaffuz kategoriyasi allaqachon mavjud',
  })
  @RequirePermission(PERMISSIONS.PRONUNCIATION_CATEGORIES.CREATE)
  @Post()
  create(@Body() dto: CreatePronunciationCategoryDto) {
    return this.pronunciationCategoryService.create(dto);
  }

  @ApiOperation({
    summary: "Talaffuz kategoriyasi ro'yxati (pagination, qidiruv, filter)",
  })
  @ApiOkResponse({
    description: 'items va meta (total, page, limit, totalPages)',
  })
  @ApiBadRequestResponse({ description: "Query parametrlari noto'g'ri" })
  @Get()
  findAll(@Query() query: QueryPronunciationCategoryDto) {
    return this.pronunciationCategoryService.findAll(query);
  }

  @ApiOperation({ summary: "Talaffuz kategoriyasini id bo'yicha olish" })
  @ApiOkResponse({ description: "Talaffuz kategoriyasi ma'lumotlari" })
  @ApiNotFoundResponse({ description: 'Talaffuz kategoriyasi topilmadi' })
  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.pronunciationCategoryService.findOne(id);
  }

  @ApiOperation({
    summary: 'Talaffuz kategoriyasini tahrirlash (permission kerak)',
  })
  @ApiOkResponse({ description: 'Talaffuz kategoriyasi yangilandi' })
  @ApiBadRequestResponse({ description: 'Validatsiya xatosi' })
  @ApiNotFoundResponse({
    description: "Talaffuz kategoriyasi yoki bog'langan yozuv topilmadi",
  })
  @ApiConflictResponse({
    description: 'Talaffuz kategoriyasi allaqachon mavjud',
  })
  @RequirePermission(PERMISSIONS.PRONUNCIATION_CATEGORIES.UPDATE)
  @Patch(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdatePronunciationCategoryDto,
  ) {
    return this.pronunciationCategoryService.update(id, dto);
  }

  @ApiOperation({
    summary: "Talaffuz kategoriyasini o'chirish (permission kerak)",
  })
  @ApiOkResponse({ description: "Talaffuz kategoriyasi o'chirildi" })
  @ApiNotFoundResponse({ description: 'Talaffuz kategoriyasi topilmadi' })
  @ApiConflictResponse({ description: "Unga bog'langan yozuvlar mavjud" })
  @RequirePermission(PERMISSIONS.PRONUNCIATION_CATEGORIES.DELETE)
  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.pronunciationCategoryService.remove(id);
  }
}
