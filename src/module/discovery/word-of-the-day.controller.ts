import {
  Body,
  Controller,
  Get,
  Param,
  Put,
  Query,
  UseGuards,
} from '@nestjs/common';
import {
  ApiBadRequestResponse,
  ApiNotFoundResponse,
  ApiOkResponse,
  ApiOperation,
  ApiParam,
  ApiTags,
} from '@nestjs/swagger';
import { AuthGuard } from '../../common/guard/jwt-auth.guard';
import { RolesGuard } from '../../common/guard/roles.guard';
import { PermissionGuard } from '../../common/guard/permission.guard';
import { ApiAuth } from '../../common/decorator/api-auth.decorator';
import { Public } from '../../common/decorator/public.decorator';
import { IsGuest, UserId } from '../../common/decorator/current-user.decorator';
import { RequirePermission } from '../../common/decorator/permission.decorator';
import { PERMISSIONS } from '../../common/helper/permissions';
import { DiscoveryService } from './discovery.service';
import {
  SetWordOfTheDayDto,
  WordOfTheDayHistoryQueryDto,
  WordOfTheDayQueryDto,
} from './dto/word-of-the-day.dto';

const WOTD_WORD_DOC =
  'WotdWord = { id, value, dictionaryId, partOfSpeech { id, title }, firstMeaning { id, shortValue, value, cefrLevel } | null, dictionary { id, title, sourceLanguageCode }, pronunciations [{ value, audio, category { title } }] (≤2), example { value, usage } | null }';

@ApiTags('Word of the day')
@ApiAuth()
@UseGuards(AuthGuard, RolesGuard, PermissionGuard)
@Controller('word-of-the-day')
export class WordOfTheDayController {
  constructor(private readonly discoveryService: DiscoveryService) {}

  @ApiOperation({
    summary: "Kun so'zi",
    description: `date berilmasa — bugun (Asia/Tashkent). Bugun uchun yozuv bo'lmasa avtomatik tanlanadi; boshqa sanalar uchun yozuv bo'lmasa word: null. ${WOTD_WORD_DOC}`,
  })
  @ApiOkResponse({ description: '{ date, isManual, word: WotdWord | null }' })
  @ApiBadRequestResponse({ description: "Sana formati noto'g'ri" })
  @Public()
  @Get()
  today(@Query() query: WordOfTheDayQueryDto, @IsGuest() guest: boolean) {
    return this.discoveryService.wordOfTheDay(query.date, guest);
  }

  @ApiOperation({
    summary: "Kun so'zlari arxivi",
    description: "Bugungacha bo'lgan sanalar, yangisi birinchi",
  })
  @ApiOkResponse({
    description: '{ items: Array<{ date, isManual, word: WotdWord }> }',
  })
  @Public()
  @Get('history')
  history(
    @Query() query: WordOfTheDayHistoryQueryDto,
    @IsGuest() guest: boolean,
  ) {
    return this.discoveryService.history(query.limit, guest);
  }

  @ApiOperation({
    summary: "Kun so'zini belgilash / almashtirish (permission kerak)",
  })
  @ApiParam({ name: 'date', example: '2026-12-09', description: 'YYYY-MM-DD' })
  @ApiOkResponse({ description: '{ date, isManual: true, word: WotdWord }' })
  @ApiBadRequestResponse({ description: "Sana formati noto'g'ri" })
  @ApiNotFoundResponse({ description: "So'z topilmadi" })
  @RequirePermission(PERMISSIONS.WORD_OF_THE_DAY.UPDATE)
  @Put(':date')
  set(
    @Param('date') date: string,
    @Body() dto: SetWordOfTheDayDto,
    @UserId() userId: number,
  ) {
    return this.discoveryService.set(date, dto.wordId, userId);
  }
}
