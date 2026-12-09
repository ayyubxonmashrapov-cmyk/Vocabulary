import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  Param,
  ParseIntPipe,
  Post,
  Query,
  Res,
  UseGuards,
} from '@nestjs/common';
import type { Response } from 'express';
import {
  ApiCreatedResponse,
  ApiNotFoundResponse,
  ApiOkResponse,
  ApiOperation,
  ApiTags,
} from '@nestjs/swagger';
import { AuthGuard } from '../../common/guard/jwt-auth.guard';
import { RolesGuard } from '../../common/guard/roles.guard';
import { PermissionGuard } from '../../common/guard/permission.guard';
import { ApiAuth } from '../../common/decorator/api-auth.decorator';
import { UserId } from '../../common/decorator/current-user.decorator';
import { HistoryService } from './history.service';
import {
  HistoryLimitQueryDto,
  RecordSearchDto,
  RecordViewDto,
} from './dto/history.dto';

const WORD_BRIEF_DOC =
  'WordBrief = { id, value, dictionaryId, partOfSpeech { id, title }, firstMeaning { id, shortValue, value, cefrLevel } | null }';

/** Agent D (Discovery): foydalanuvchining shaxsiy tarixi (permission kerak emas). */
@ApiTags('History')
@ApiAuth()
@UseGuards(AuthGuard, RolesGuard, PermissionGuard)
@Controller('me/history')
export class HistoryController {
  constructor(private readonly historyService: HistoryService) {}

  @ApiOperation({
    summary: "So'z ko'rilganini qayd etish",
    description:
      "Upsert: viewCount + 1, lastViewedAt = hozir. 10 soniya ichidagi takror ko'rish hisoblanmaydi",
  })
  @ApiOkResponse({ description: '{ wordId, viewCount, lastViewedAt }' })
  @ApiNotFoundResponse({ description: "So'z topilmadi" })
  @HttpCode(200)
  @Post('views')
  recordView(@UserId() userId: number, @Body() dto: RecordViewDto) {
    return this.historyService.recordView(userId, dto.wordId);
  }

  @ApiOperation({
    summary: "Yaqinda ko'rilgan so'zlar",
    description: `lastViewedAt bo'yicha kamayish tartibida. ${WORD_BRIEF_DOC}`,
  })
  @ApiOkResponse({
    description:
      '{ items: [{ wordId, viewCount, lastViewedAt, word: WordBrief }] }',
  })
  @Get('views')
  listViews(@UserId() userId: number, @Query() query: HistoryLimitQueryDto) {
    return this.historyService.listViews(userId, query.limit);
  }

  @ApiOperation({ summary: "Ko'rilganlar tarixini tozalash" })
  @ApiOkResponse({ description: '{ count }' })
  @Delete('views')
  clearViews(@UserId() userId: number) {
    return this.historyService.clearViews(userId);
  }

  @ApiOperation({ summary: "Ko'rilganlar tarixidan bitta so'zni o'chirish" })
  @ApiOkResponse({ description: '{}' })
  @ApiNotFoundResponse({ description: "Tarixda bunday so'z yo'q" })
  @Delete('views/:wordId')
  removeView(
    @UserId() userId: number,
    @Param('wordId', ParseIntPipe) wordId: number,
  ) {
    return this.historyService.removeView(userId, wordId);
  }

  @ApiOperation({
    summary: 'Qidiruvni tarixga yozish',
    description:
      "Bir xil (normalizatsiyadan keyin) so'rov 10 daqiqa ichida takrorlansa — mavjud yozuv yangilanadi (200), aks holda yangi yozuv (201). Har bir foydalanuvchi uchun oxirgi 100 ta saqlanadi",
  })
  @ApiCreatedResponse({
    description: '{ id, query, dictionaryId, resultCount, createdAt }',
  })
  @Post('searches')
  async recordSearch(
    @UserId() userId: number,
    @Body() dto: RecordSearchDto,
    @Res({ passthrough: true }) res: Response,
  ) {
    const result = await this.historyService.recordSearch(userId, dto);
    res.status(result.statusCode);
    return result;
  }

  @ApiOperation({
    summary: 'Oxirgi qidiruvlar',
    description: "normalizedQuery bo'yicha takrorlarsiz, yangisi birinchi",
  })
  @ApiOkResponse({
    description:
      '{ items: [{ id, query, dictionaryId, resultCount, createdAt }] }',
  })
  @Get('searches')
  listSearches(@UserId() userId: number, @Query() query: HistoryLimitQueryDto) {
    return this.historyService.listSearches(userId, query.limit);
  }

  @ApiOperation({ summary: 'Qidiruv tarixini tozalash' })
  @ApiOkResponse({ description: '{ count }' })
  @Delete('searches')
  clearSearches(@UserId() userId: number) {
    return this.historyService.clearSearches(userId);
  }

  @ApiOperation({
    summary: "Qidiruv tarixidan bitta so'rovni o'chirish",
    description: "Shu so'rovning barcha takrorlari ham o'chadi",
  })
  @ApiOkResponse({ description: '{}' })
  @ApiNotFoundResponse({ description: 'Yozuv topilmadi' })
  @Delete('searches/:id')
  removeSearch(
    @UserId() userId: number,
    @Param('id', ParseIntPipe) id: number,
  ) {
    return this.historyService.removeSearch(userId, id);
  }

  @ApiOperation({
    summary: "Butun tarixni tozalash (ko'rilganlar + qidiruvlar)",
  })
  @ApiOkResponse({ description: '{ views, searches }' })
  @Delete()
  clearAll(@UserId() userId: number) {
    return this.historyService.clearAll(userId);
  }
}
