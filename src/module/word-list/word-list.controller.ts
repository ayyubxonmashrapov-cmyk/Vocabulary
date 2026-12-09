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
  Res,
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
import type { Response } from 'express';
import { AuthGuard } from '../../common/guard/jwt-auth.guard';
import { RolesGuard } from '../../common/guard/roles.guard';
import { PermissionGuard } from '../../common/guard/permission.guard';
import { ApiAuth } from '../../common/decorator/api-auth.decorator';
import { UserId } from '../../common/decorator/current-user.decorator';
import { WordListService } from './word-list.service';
import { CreateWordListDto } from './dto/create-word-list.dto';
import { UpdateWordListDto } from './dto/update-word-list.dto';
import { QueryWordListItemsDto } from './dto/query-word-list-items.dto';
import { AddWordListItemDto } from './dto/add-word-list-item.dto';

const LIST_SHAPE =
  'WordList { id, userId, title, description, isDefault, isPublic, createdAt, updatedAt } + itemCount';
const ITEM_SHAPE =
  '{ listId, meaningId, wordId, note, addedAt, word: { id, value, dictionaryId, partOfSpeech: { id, title }, pronunciation: { value, audio, category: { title } } | null }, meaning: { id, shortValue, value, cefrLevel } }';

/**
 * Agent L (Lists). Shaxsiy so'z ro'yxatlari — faqat joriy userga tegishli, permission kerak emas.
 * Boshqa userning ro'yxati → 404 (isPublic ro'yxatni faqat o'qish mumkin).
 */
@ApiTags('Word lists')
@ApiAuth()
@UseGuards(AuthGuard, RolesGuard, PermissionGuard)
@Controller('word-lists')
export class WordListController {
  constructor(private readonly wordListService: WordListService) {}

  @ApiOperation({
    summary: "Mening so'z ro'yxatlarim",
    description:
      'Default "Saqlanganlar" ro\'yxati birinchi so\'rovda avtomatik yaratiladi. Tartib: default, keyin createdAt asc.',
  })
  @ApiOkResponse({
    description: `{ items: Array<${LIST_SHAPE} + previewWords: string[]> }`,
  })
  @Get()
  findMine(@UserId() userId: number) {
    return this.wordListService.findMine(userId);
  }

  @ApiOperation({ summary: "Yangi ro'yxat yaratish" })
  @ApiCreatedResponse({ description: `${LIST_SHAPE} (itemCount: 0)` })
  @ApiBadRequestResponse({
    description: "Validatsiya xatosi yoki ro'yxatlar soni chegarasi",
  })
  @Post()
  create(@UserId() userId: number, @Body() dto: CreateWordListDto) {
    return this.wordListService.create(userId, dto);
  }

  @ApiOperation({ summary: "Ro'yxat (o'ziniki yoki ommaviy)" })
  @ApiOkResponse({ description: LIST_SHAPE })
  @ApiNotFoundResponse({ description: "Ro'yxat topilmadi" })
  @Get(':id')
  findOne(@UserId() userId: number, @Param('id', ParseIntPipe) id: number) {
    return this.wordListService.findOne(userId, id);
  }

  @ApiOperation({
    summary: "Ro'yxatni tahrirlash",
    description:
      "title, description, isPublic. Default ro'yxatni ham qayta nomlash mumkin.",
  })
  @ApiOkResponse({ description: 'WordList' })
  @ApiNotFoundResponse({ description: "Ro'yxat topilmadi" })
  @Patch(':id')
  update(
    @UserId() userId: number,
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateWordListDto,
  ) {
    return this.wordListService.update(userId, id, dto);
  }

  @ApiOperation({ summary: "Ro'yxatni o'chirish (default ro'yxat → 400)" })
  @ApiOkResponse({ description: '{}' })
  @ApiBadRequestResponse({
    description: "Default ro'yxatni o'chirib bo'lmaydi",
  })
  @ApiNotFoundResponse({ description: "Ro'yxat topilmadi" })
  @Delete(':id')
  remove(@UserId() userId: number, @Param('id', ParseIntPipe) id: number) {
    return this.wordListService.remove(userId, id);
  }

  @ApiOperation({
    summary: "Ro'yxatdagi so'zlar (pagination, qidiruv)",
    description:
      "search — so'z yoki ma'no matni bo'yicha. Tartib: addedAt desc.",
  })
  @ApiOkResponse({ description: `paginated ${ITEM_SHAPE}` })
  @ApiNotFoundResponse({ description: "Ro'yxat topilmadi" })
  @Get(':id/items')
  findItems(
    @UserId() userId: number,
    @Param('id', ParseIntPipe) id: number,
    @Query() query: QueryWordListItemsDto,
  ) {
    return this.wordListService.findItems(userId, id, query);
  }

  @ApiOperation({
    summary: "Ro'yxatga ma'no qo'shish (idempotent)",
    description:
      "Yangi bo'lsa 201 va +1 XP (word_saved), allaqachon bo'lsa 200 (note berilsa yangilanadi).",
  })
  @ApiCreatedResponse({ description: ITEM_SHAPE })
  @ApiOkResponse({ description: `${ITEM_SHAPE} (allaqachon mavjud)` })
  @ApiNotFoundResponse({ description: "Ro'yxat yoki ma'no topilmadi" })
  @Post(':id/items')
  async addItem(
    @UserId() userId: number,
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: AddWordListItemDto,
    @Res({ passthrough: true }) res: Response,
  ) {
    const result = await this.wordListService.addItem(userId, id, dto);
    res.status(result.statusCode);
    return result;
  }

  @ApiOperation({ summary: "Ro'yxatdan ma'noni olib tashlash" })
  @ApiOkResponse({ description: '{}' })
  @ApiNotFoundResponse({ description: "Ro'yxat yoki element topilmadi" })
  @Delete(':id/items/:meaningId')
  removeItem(
    @UserId() userId: number,
    @Param('id', ParseIntPipe) id: number,
    @Param('meaningId', ParseIntPipe) meaningId: number,
  ) {
    return this.wordListService.removeItem(userId, id, meaningId);
  }
}
