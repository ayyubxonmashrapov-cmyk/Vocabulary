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
import { PosPropertyCategoryService } from './pos-property-category.service';
import { CreatePosPropertyCategoryDto } from './dto/create-pos-property-category.dto';
import { QueryPosPropertyCategoryDto } from './dto/query-pos-property-category.dto';

@ApiTags('Part of speech property categories')
@ApiAuth()
@UseGuards(AuthGuard, RolesGuard, PermissionGuard)
@Controller('pos-property-categories')
export class PosPropertyCategoryController {
  constructor(
    private readonly posPropertyCategoryService: PosPropertyCategoryService,
  ) {}

  @ApiOperation({
    summary: "So'z turkumi kategoriyasi bog'lash (permission kerak)",
  })
  @ApiCreatedResponse({ description: "Bog'lanish yaratildi" })
  @ApiBadRequestResponse({ description: 'Validatsiya xatosi' })
  @ApiNotFoundResponse({ description: "Bog'lanadigan yozuv topilmadi" })
  @ApiConflictResponse({ description: "Bu bog'lanish allaqachon mavjud" })
  @RequirePermission(PERMISSIONS.POS_PROPERTY_CATEGORIES.CREATE)
  @Post()
  create(@Body() dto: CreatePosPropertyCategoryDto) {
    return this.posPropertyCategoryService.create(dto);
  }

  @ApiOperation({
    summary:
      "So'z turkumi kategoriyasi ro'yxati (partOfSpeechId / propertyCategoryId bo'yicha filter)",
  })
  @ApiOkResponse({
    description: 'items va meta (total, page, limit, totalPages)',
  })
  @ApiBadRequestResponse({ description: "Query parametrlari noto'g'ri" })
  @Get()
  findAll(@Query() query: QueryPosPropertyCategoryDto) {
    return this.posPropertyCategoryService.findAll(query);
  }

  @ApiOperation({
    summary: "So'z turkumi kategoriyasini kalit juftligi bo'yicha olish",
  })
  @ApiOkResponse({ description: "Bog'lanish ma'lumotlari" })
  @ApiNotFoundResponse({ description: "Bog'lanish topilmadi" })
  @Get(':partOfSpeechId/:propertyCategoryId')
  findOne(
    @Param('partOfSpeechId', ParseIntPipe) partOfSpeechId: number,
    @Param('propertyCategoryId', ParseIntPipe) propertyCategoryId: number,
  ) {
    return this.posPropertyCategoryService.findOne(
      partOfSpeechId,
      propertyCategoryId,
    );
  }

  @ApiOperation({
    summary: "So'z turkumi kategoriyasini o'chirish (permission kerak)",
  })
  @ApiOkResponse({ description: "Bog'lanish o'chirildi" })
  @ApiNotFoundResponse({ description: "Bog'lanish topilmadi" })
  @RequirePermission(PERMISSIONS.POS_PROPERTY_CATEGORIES.DELETE)
  @Delete(':partOfSpeechId/:propertyCategoryId')
  remove(
    @Param('partOfSpeechId', ParseIntPipe) partOfSpeechId: number,
    @Param('propertyCategoryId', ParseIntPipe) propertyCategoryId: number,
  ) {
    return this.posPropertyCategoryService.remove(
      partOfSpeechId,
      propertyCategoryId,
    );
  }
}
