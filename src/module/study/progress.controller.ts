import { Body, Controller, Get, Patch, UseGuards } from '@nestjs/common';
import {
  ApiBadRequestResponse,
  ApiOkResponse,
  ApiOperation,
  ApiTags,
} from '@nestjs/swagger';
import { AuthGuard } from '../../common/guard/jwt-auth.guard';
import { RolesGuard } from '../../common/guard/roles.guard';
import { PermissionGuard } from '../../common/guard/permission.guard';
import { ApiAuth } from '../../common/decorator/api-auth.decorator';
import { UserId } from '../../common/decorator/current-user.decorator';
import { ProgressService } from './progress.service';
import { UpdateGoalDto } from './dto/progress.dto';

@ApiTags('Study')
@ApiAuth()
@UseGuards(AuthGuard, RolesGuard, PermissionGuard)
@Controller('study/progress')
export class ProgressController {
  constructor(private readonly progressService: ProgressService) {}

  @ApiOperation({
    summary: 'Natijalar: streak, XP, 90 kunlik heatmap, kartalar, testlar',
  })
  @ApiOkResponse({
    description:
      '{ streak, heatmap: [{ date, xp, reviews, quizzes }], cards, savedCount, quiz: { attempts, avgScore } }',
  })
  @Get()
  progress(@UserId() userId: number) {
    return this.progressService.progress(userId);
  }

  @ApiOperation({ summary: "Kunlik XP maqsadini o'zgartirish (5..500)" })
  @ApiOkResponse({ description: 'ActivitySummary' })
  @ApiBadRequestResponse({ description: 'Validatsiya xatosi' })
  @Patch('goal')
  goal(@UserId() userId: number, @Body() dto: UpdateGoalDto) {
    return this.progressService.updateGoal(userId, dto.dailyGoalXp);
  }
}
