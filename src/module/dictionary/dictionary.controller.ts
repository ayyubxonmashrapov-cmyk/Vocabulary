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
  Req,
  Res,
  StreamableFile,
  UseGuards,
} from '@nestjs/common';
import {
  ApiBadRequestResponse,
  ApiCreatedResponse,
  ApiNotFoundResponse,
  ApiOkResponse,
  ApiOperation,
  ApiTags,
} from '@nestjs/swagger';
import type { Request, Response } from 'express';
import { gunzipSync } from 'node:zlib';
import { AuthGuard } from '../../common/guard/jwt-auth.guard';
import { RolesGuard } from '../../common/guard/roles.guard';
import { PermissionGuard } from '../../common/guard/permission.guard';
import { RequirePermission } from '../../common/decorator/permission.decorator';
import { PERMISSIONS } from '../../common/helper/permissions';
import { ApiAuth } from '../../common/decorator/api-auth.decorator';
import { Public } from '../../common/decorator/public.decorator';
import { IsGuest } from '../../common/decorator/current-user.decorator';
import { successRes } from '../../common/helper/success-response';
import { DictionaryExportService } from './dictionary-export.service';
import { DictionaryService } from './dictionary.service';
import { CreateDictionaryDto } from './dto/create-dictionary.dto';
import { UpdateDictionaryDto } from './dto/update-dictionary.dto';
import { QueryDictionaryDto } from './dto/query-dictionary.dto';

@ApiTags('Dictionaries')
@ApiAuth()
@UseGuards(AuthGuard, RolesGuard, PermissionGuard)
@Controller('dictionaries')
export class DictionaryController {
  constructor(
    private readonly dictionaryService: DictionaryService,
    private readonly exportService: DictionaryExportService,
  ) {}

  @ApiOperation({ summary: "Lug'at yaratish (permission kerak)" })
  @ApiCreatedResponse({ description: "Lug'at yaratildi" })
  @ApiBadRequestResponse({ description: 'Validatsiya xatosi' })
  @ApiNotFoundResponse({ description: "Bog'langan yozuv topilmadi" })
  @RequirePermission(PERMISSIONS.DICTIONARIES.CREATE)
  @Post()
  create(@Body() dto: CreateDictionaryDto) {
    return this.dictionaryService.create(dto);
  }

  @ApiOperation({ summary: "Lug'at ro'yxati (pagination, qidiruv, filter)" })
  @ApiOkResponse({
    description: 'items va meta (total, page, limit, totalPages)',
  })
  @ApiBadRequestResponse({ description: "Query parametrlari noto'g'ri" })
  @Public()
  @Get()
  findAll(@Query() query: QueryDictionaryDto, @IsGuest() guest: boolean) {
    return this.dictionaryService.findAll(query, guest);
  }

  @ApiOperation({ summary: "Lug'atni id bo'yicha olish" })
  @ApiOkResponse({ description: "Lug'at ma'lumotlari" })
  @ApiNotFoundResponse({ description: "Lug'at topilmadi" })
  @Public()
  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number, @IsGuest() guest: boolean) {
    return this.dictionaryService.findOne(id, guest);
  }

  @ApiOperation({
    summary: "Lug'atni butunligicha yuklab olish (brauzerda qidirish uchun)",
    description:
      "Faqat faol lug'atlar. data: { version, dictionary { id, title }, words: [GET /words/:id shakli (dictionary siz) + relations (GET /word-relations dagi groups)] }. So'zlar GET /words tartibida.",
  })
  @ApiOkResponse({ description: "Lug'at mazmuni (gzip JSON)" })
  @ApiNotFoundResponse({ description: "Lug'at topilmadi yoki nofaol" })
  @Public()
  @Get(':id/export')
  async export(
    @Param('id', ParseIntPipe) id: number,
    @Req() req: Request,
    @Res({ passthrough: true }) res: Response,
  ) {
    const { body } = await this.exportService.get(id);
    res.vary('Accept-Encoding');
    // Nusxani va uning versiyasini frontend o'zi saqlaydi
    res.setHeader('Cache-Control', 'no-store');
    const type = 'application/json; charset=utf-8';
    if (!req.acceptsEncodings('gzip')) {
      return new StreamableFile(gunzipSync(body), { type });
    }
    res.setHeader('Content-Encoding', 'gzip');
    return new StreamableFile(body, { type, length: body.length });
  }

  @ApiOperation({
    summary: "Yuklab olinadigan lug'at versiyasi",
    description:
      'Yuklab olingan nusxa eskirganini tekshirish uchun: { version, wordCount, size (bayt, gzip) }',
  })
  @ApiOkResponse({ description: 'version, wordCount, size' })
  @ApiNotFoundResponse({ description: "Lug'at topilmadi yoki nofaol" })
  @Public()
  @Get(':id/export/version')
  async exportVersion(@Param('id', ParseIntPipe) id: number) {
    const { version, wordCount, body } = await this.exportService.get(id);
    return successRes({ version, wordCount, size: body.length });
  }

  @ApiOperation({ summary: "Lug'atni tahrirlash (permission kerak)" })
  @ApiOkResponse({ description: "Lug'at yangilandi" })
  @ApiBadRequestResponse({ description: 'Validatsiya xatosi' })
  @ApiNotFoundResponse({
    description: "Lug'at yoki bog'langan yozuv topilmadi",
  })
  @RequirePermission(PERMISSIONS.DICTIONARIES.UPDATE)
  @Patch(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateDictionaryDto,
  ) {
    return this.dictionaryService.update(id, dto);
  }

  @ApiOperation({ summary: "Lug'atni o'chirish (permission kerak)" })
  @ApiOkResponse({ description: "Lug'at o'chirildi" })
  @ApiNotFoundResponse({ description: "Lug'at topilmadi" })
  @RequirePermission(PERMISSIONS.DICTIONARIES.DELETE)
  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.dictionaryService.remove(id);
  }
}
