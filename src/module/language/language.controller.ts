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
import { LanguageService } from './language.service';
import { CreateLanguageDto } from './dto/create-language.dto';
import { UpdateLanguageDto } from './dto/update-language.dto';
import { QueryLanguageDto } from './dto/query-language.dto';

@ApiTags('Languages')
@ApiAuth()
@UseGuards(AuthGuard, RolesGuard, PermissionGuard)
@Controller('languages')
export class LanguageController {
  constructor(private readonly languageService: LanguageService) {}

  @ApiOperation({ summary: 'Til yaratish (permission kerak)' })
  @ApiCreatedResponse({ description: 'Til yaratildi' })
  @ApiBadRequestResponse({ description: 'Validatsiya xatosi' })
  @ApiConflictResponse({ description: 'Til allaqachon mavjud' })
  @RequirePermission(PERMISSIONS.LANGUAGES.CREATE)
  @Post()
  create(@Body() dto: CreateLanguageDto) {
    return this.languageService.create(dto);
  }

  @ApiOperation({ summary: "Til ro'yxati (pagination, qidiruv, filter)" })
  @ApiOkResponse({
    description: 'items va meta (total, page, limit, totalPages)',
  })
  @ApiBadRequestResponse({ description: "Query parametrlari noto'g'ri" })
  @Get()
  findAll(@Query() query: QueryLanguageDto) {
    return this.languageService.findAll(query);
  }

  @ApiOperation({ summary: "Tilni id bo'yicha olish" })
  @ApiOkResponse({ description: "Til ma'lumotlari" })
  @ApiNotFoundResponse({ description: 'Til topilmadi' })
  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.languageService.findOne(id);
  }

  @ApiOperation({ summary: 'Tilni tahrirlash (permission kerak)' })
  @ApiOkResponse({ description: 'Til yangilandi' })
  @ApiBadRequestResponse({ description: 'Validatsiya xatosi' })
  @ApiNotFoundResponse({ description: "Til yoki bog'langan yozuv topilmadi" })
  @ApiConflictResponse({ description: 'Til allaqachon mavjud' })
  @RequirePermission(PERMISSIONS.LANGUAGES.UPDATE)
  @Patch(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateLanguageDto,
  ) {
    return this.languageService.update(id, dto);
  }

  @ApiOperation({ summary: "Tilni o'chirish (permission kerak)" })
  @ApiOkResponse({ description: "Til o'chirildi" })
  @ApiNotFoundResponse({ description: 'Til topilmadi' })
  @ApiConflictResponse({ description: "Unga bog'langan yozuvlar mavjud" })
  @RequirePermission(PERMISSIONS.LANGUAGES.DELETE)
  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.languageService.remove(id);
  }
}
