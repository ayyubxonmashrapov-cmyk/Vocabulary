import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  ParseIntPipe,
  Post,
  Query,
  Res,
  UseGuards,
} from '@nestjs/common';
import type { Response } from 'express';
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
import { ApiAuth } from '../../common/decorator/api-auth.decorator';
import { UserId } from '../../common/decorator/current-user.decorator';
import { successRes } from '../../common/helper/success-response';
import { StudyService } from './study.service';
import {
  CreateCardDto,
  QueueQueryDto,
  ReviewCardDto,
  SyncCardsDto,
} from './dto/card.dto';

/** Agent S (Study): SM-2 flashcards + header streak. Quiz va progress alohida controllerlarda. */
@ApiTags('Study')
@ApiAuth()
@UseGuards(AuthGuard, RolesGuard, PermissionGuard)
@Controller('study')
export class StudyController {
  constructor(private readonly studyService: StudyService) {}

  @ApiOperation({ summary: 'Streak va bugungi XP (header badge)' })
  @ApiOkResponse({
    description:
      '{ currentStreak, longestStreak, lastActiveDate, activeToday, todayXp, totalXp, dailyGoalXp, today }',
  })
  @Get('streak')
  streak(@UserId() userId: number) {
    return this.studyService.streak(userId);
  }

  @ApiOperation({ summary: 'SRS kartalar xulosasi' })
  @ApiOkResponse({
    description:
      "{ new, learning, mature, dueToday, total } — dueToday: ko'rilgan va bugun oxirigacha muddati keladigan kartalar",
  })
  @Get('cards/summary')
  cardsSummary(@UserId() userId: number) {
    return this.studyService.cardsSummary(userId);
  }

  @ApiOperation({
    summary:
      "Ma'noni takrorlashga qo'shish (idempotent: 201 yangi, 200 mavjud)",
  })
  @ApiCreatedResponse({ description: 'ReviewCard & { state }' })
  @ApiNotFoundResponse({ description: "Ma'no topilmadi" })
  @Post('cards')
  async addCard(
    @UserId() userId: number,
    @Body() dto: CreateCardDto,
    @Res({ passthrough: true }) res: Response,
  ) {
    const { created, card } = await this.studyService.addCard(
      userId,
      dto.meaningId,
    );
    const status = created ? HttpStatus.CREATED : HttpStatus.OK;
    res.status(status);
    return successRes(card, status);
  }

  @ApiOperation({
    summary:
      "Ro'yxat(lar)dagi barcha ma'nolar uchun karta yaratish (mavjudlari o'tkaziladi)",
  })
  @ApiOkResponse({ description: '{ created }' })
  @ApiNotFoundResponse({ description: "Ro'yxat topilmadi" })
  @HttpCode(HttpStatus.OK)
  @Post('cards/sync')
  sync(@UserId() userId: number, @Body() dto: SyncCardsDto) {
    return this.studyService.syncCards(userId, dto.listId);
  }

  @ApiOperation({
    summary:
      'Takrorlash navbati: muddati kelgan kartalar, keyin kunlik limit doirasida yangilari',
    description:
      "Ro'yxat elementlari uchun yetishmayotgan kartalar avtomatik yaratiladi. Har bir kartada `preview` — har bir baho uchun keyingi interval.",
  })
  @ApiOkResponse({ description: '{ dueCount, newCount, newTotal, cards }' })
  @ApiNotFoundResponse({ description: "Ro'yxat topilmadi" })
  @Get('queue')
  queue(@UserId() userId: number, @Query() query: QueueQueryDto) {
    return this.studyService.queue(userId, query);
  }

  @ApiOperation({ summary: 'Kartani baholash (SM-2), +2 XP' })
  @ApiOkResponse({ description: '{ card, activity }' })
  @ApiBadRequestResponse({ description: "Noto'g'ri baho" })
  @ApiNotFoundResponse({ description: 'Karta topilmadi' })
  @HttpCode(HttpStatus.OK)
  @Post('cards/:id/review')
  review(
    @UserId() userId: number,
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: ReviewCardDto,
  ) {
    return this.studyService.review(userId, id, dto.grade);
  }

  @ApiOperation({ summary: "Kartani o'chirish" })
  @ApiOkResponse({ description: '{}' })
  @ApiNotFoundResponse({ description: 'Karta topilmadi' })
  @Delete('cards/:id')
  remove(@UserId() userId: number, @Param('id', ParseIntPipe) id: number) {
    return this.studyService.removeCard(userId, id);
  }
}
