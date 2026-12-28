import {
  Body,
  Controller,
  Get,
  HttpCode,
  HttpStatus,
  Post,
  Query,
  UseGuards,
} from '@nestjs/common';
import {
  ApiBadRequestResponse,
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
import { WordListService } from './word-list.service';
import { SavedStatusQueryDto, ToggleSavedDto } from './dto/saved.dto';

/** Agent L (Lists). Yulduzcha: "Saqlanganlar" (default ro'yxat) holati va almashtirish. */
@ApiTags('Word lists')
@ApiAuth()
@UseGuards(AuthGuard, RolesGuard, PermissionGuard)
@Controller('saved')
export class SavedController {
  constructor(private readonly wordListService: WordListService) {}

  @ApiOperation({
    summary: "Ma'nolar saqlanganmi (bulk)",
    description:
      'Faqat kamida bitta ro\'yxatda bor ma\'nolar qaytadi. inDefault — "Saqlanganlar"da borligi.',
  })
  @ApiOkResponse({
    description:
      '{ items: [{ meaningId, inDefault: boolean, listIds: number[] }] }',
  })
  @ApiBadRequestResponse({
    description: "meaningIds noto'g'ri yoki 100 tadan ko'p",
  })
  @Get('status')
  status(@UserId() userId: number, @Query() query: SavedStatusQueryDto) {
    return this.wordListService.savedStatus(userId, query.meaningIds);
  }

  @ApiOperation({
    summary: '"Saqlanganlar"da ma\'noni almashtirish',
    description:
      "saved berilmasa teskarisiga almashtiradi, berilsa aniq holatga o'rnatadi. Yangi saqlanganda +1 XP (word_saved).",
  })
  @ApiOkResponse({ description: '{ meaningId, saved: boolean, listId }' })
  @ApiNotFoundResponse({ description: "Ma'no topilmadi" })
  @HttpCode(HttpStatus.OK)
  @Post('toggle')
  toggle(@UserId() userId: number, @Body() dto: ToggleSavedDto) {
    return this.wordListService.toggleSaved(userId, dto);
  }
}
