import { Controller, Get, UseGuards } from '@nestjs/common';
import { ApiOkResponse, ApiOperation, ApiTags } from '@nestjs/swagger';
import { AuthGuard } from '../../common/guard/jwt-auth.guard';
import { RolesGuard } from '../../common/guard/roles.guard';
import { PermissionGuard } from '../../common/guard/permission.guard';
import { ApiAuth } from '../../common/decorator/api-auth.decorator';
import { UserId } from '../../common/decorator/current-user.decorator';
import { StudyService } from './study.service';

/**
 * Agent S (Study). Hammasi `/study/*` ostida: cards (SM-2), quiz, progress.
 * Agent S xohlasa alohida controllerlarga (study-cards / quiz / progress) bo'lib, study.module.ts ga qo'shadi.
 */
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

  @ApiOperation({ summary: 'SRS kartalar xulosasi (placeholder)' })
  @Get('cards/summary')
  cardsSummary(@UserId() userId: number) {
    return this.studyService.cardsSummary(userId);
  }
}
