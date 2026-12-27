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
import { Public } from '../../common/decorator/public.decorator';
import { IsGuest } from '../../common/decorator/current-user.decorator';
import { WordService } from './word.service';
import { CreateWordDto } from './dto/create-word.dto';
import { UpdateWordDto } from './dto/update-word.dto';
import { QueryWordDto } from './dto/query-word.dto';

@ApiTags('Words')
@ApiAuth()
@UseGuards(AuthGuard, RolesGuard, PermissionGuard)
@Controller('words')
export class WordController {
  constructor(private readonly wordService: WordService) {}

  @ApiOperation({ summary: "So'z yaratish (permission kerak)" })
  @ApiCreatedResponse({ description: "So'z yaratildi" })
  @ApiBadRequestResponse({ description: 'Validatsiya xatosi' })
  @ApiNotFoundResponse({ description: "Bog'langan yozuv topilmadi" })
  @RequirePermission(PERMISSIONS.WORDS.CREATE)
  @Post()
  create(@Body() dto: CreateWordDto) {
    return this.wordService.create(dto);
  }

  @ApiOperation({
    summary: "So'z ro'yxati (pagination, qidiruv, filter)",
    description:
      "Har bir element: so'z maydonlari, partOfSpeech { id, title } va firstMeaning { id, shortValue, value, cefrLevel } | null (eng kichik position, keyin eng kichik id bo'yicha birinchi ma'no)",
  })
  @ApiOkResponse({
    description:
      'items (firstMeaning bilan) va meta (total, page, limit, totalPages)',
  })
  @ApiBadRequestResponse({ description: "Query parametrlari noto'g'ri" })
  @Public()
  @Get()
  findAll(@Query() query: QueryWordDto, @IsGuest() guest: boolean) {
    return this.wordService.findAll(query, guest);
  }

  @ApiOperation({ summary: "So'zni id bo'yicha olish" })
  @ApiOkResponse({ description: "So'z ma'lumotlari" })
  @ApiNotFoundResponse({ description: "So'z topilmadi" })
  @Public()
  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number, @IsGuest() guest: boolean) {
    return this.wordService.findOne(id, guest);
  }

  @ApiOperation({ summary: "So'zni tahrirlash (permission kerak)" })
  @ApiOkResponse({ description: "So'z yangilandi" })
  @ApiBadRequestResponse({ description: 'Validatsiya xatosi' })
  @ApiNotFoundResponse({ description: "So'z yoki bog'langan yozuv topilmadi" })
  @RequirePermission(PERMISSIONS.WORDS.UPDATE)
  @Patch(':id')
  update(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdateWordDto) {
    return this.wordService.update(id, dto);
  }

  @ApiOperation({ summary: "So'zni o'chirish (permission kerak)" })
  @ApiOkResponse({ description: "So'z o'chirildi" })
  @ApiNotFoundResponse({ description: "So'z topilmadi" })
  @RequirePermission(PERMISSIONS.WORDS.DELETE)
  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.wordService.remove(id);
  }
}
