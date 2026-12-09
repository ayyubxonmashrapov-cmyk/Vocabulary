import {
  Body,
  Controller,
  Get,
  HttpCode,
  HttpStatus,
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
import { ApiAuth } from '../../common/decorator/api-auth.decorator';
import { UserId } from '../../common/decorator/current-user.decorator';
import { PaginationDto } from '../../common/dto/pagination.dto';
import { QuizService } from './quiz.service';
import { QuizAnswerDto, StartQuizDto, SubmitQuizDto } from './dto/quiz.dto';

@ApiTags('Study')
@ApiAuth()
@UseGuards(AuthGuard, RolesGuard, PermissionGuard)
@Controller('study/quiz')
export class QuizController {
  constructor(private readonly quizService: QuizService) {}

  @ApiOperation({
    summary: 'Test boshlash (javob kaliti serverda qoladi)',
    description:
      "Manba: saved (barcha ro'yxatlar), list (sourceId), srs (muddati kelgan kartalar), dictionary (dictionaryId + ixtiyoriy cefr). Kamida 4 ta ma'no kerak.",
  })
  @ApiCreatedResponse({ description: '{ attemptId, mode, total, questions }' })
  @ApiBadRequestResponse({ description: "Kamida 4 ta so'z kerak" })
  @ApiNotFoundResponse({ description: "Ro'yxat yoki lug'at topilmadi" })
  @Post()
  start(@UserId() userId: number, @Body() dto: StartQuizDto) {
    return this.quizService.start(userId, dto);
  }

  @ApiOperation({ summary: 'Yakunlangan testlar tarixi' })
  @ApiOkResponse({ description: 'items, meta' })
  @Get('attempts')
  attempts(@UserId() userId: number, @Query() query: PaginationDto) {
    return this.quizService.attempts(userId, query);
  }

  @ApiOperation({
    summary: 'Bitta savolga javob (darhol natija; javob qulflanadi)',
  })
  @ApiOkResponse({
    description:
      '{ index, type, prompt, correct, given, optionId, correctOptionId, expected }',
  })
  @ApiConflictResponse({ description: 'Test allaqachon yakunlangan' })
  @ApiNotFoundResponse({ description: 'Test topilmadi' })
  @HttpCode(HttpStatus.OK)
  @Post(':attemptId/answer')
  answer(
    @UserId() userId: number,
    @Param('attemptId', ParseIntPipe) attemptId: number,
    @Body() dto: QuizAnswerDto,
  ) {
    return this.quizService.answer(userId, attemptId, dto);
  }

  @ApiOperation({ summary: 'Testni yakunlash (server baholaydi, XP)' })
  @ApiOkResponse({
    description: '{ attemptId, total, correct, xpEarned, results, activity }',
  })
  @ApiConflictResponse({ description: 'Test allaqachon yakunlangan' })
  @ApiNotFoundResponse({ description: 'Test topilmadi' })
  @HttpCode(HttpStatus.OK)
  @Post(':attemptId/submit')
  submit(
    @UserId() userId: number,
    @Param('attemptId', ParseIntPipe) attemptId: number,
    @Body() dto: SubmitQuizDto,
  ) {
    return this.quizService.submit(userId, attemptId, dto);
  }
}
