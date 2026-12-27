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
import { Public } from '../../common/decorator/public.decorator';
import { RequirePermission } from '../../common/decorator/permission.decorator';
import { IsGuest, UserId } from '../../common/decorator/current-user.decorator';
import { PERMISSIONS } from '../../common/helper/permissions';
import { WordRelationService } from './word-relation.service';
import { CreateWordRelationDto } from './dto/create-word-relation.dto';
import { UpdateWordRelationDto } from './dto/update-word-relation.dto';
import {
  DeleteWordRelationQueryDto,
  QueryWordRelationDto,
} from './dto/query-word-relation.dto';

/**
 * Agent R (Relations). Simmetrik turlar (synonym/antonym/related) juft qator (A→B, B→A)
 * sifatida saqlanadi; idiom/phrasal_verb esa bitta yo'nalishli qator.
 */
@ApiTags('Word relations')
@ApiAuth()
@UseGuards(AuthGuard, RolesGuard, PermissionGuard)
@Controller('word-relations')
export class WordRelationController {
  constructor(private readonly wordRelationService: WordRelationService) {}

  @ApiOperation({
    summary: "So'zning bog'lanishlari (turlar bo'yicha guruhlangan)",
    description:
      "data: { wordId, groups: [{ type, direction: 'out'|'in', items: [{ id, type, direction, meaningId, note, position, word: WordBrief }] }] }. " +
      "Barcha chiquvchi qatorlar + kiruvchi qatorlar faqat idiom/phrasal_verb uchun ('in' = asosiy so'z).",
  })
  @ApiOkResponse({ description: '{ wordId, groups }' })
  @ApiNotFoundResponse({ description: "So'z topilmadi" })
  @Public()
  @Get()
  findForWord(@Query() query: QueryWordRelationDto, @IsGuest() guest: boolean) {
    return this.wordRelationService.findForWord(query.wordId, guest);
  }

  @ApiOperation({
    summary: "Bog'lanish yaratish (permission kerak)",
    description:
      "symmetric (synonym/antonym/related uchun default true) bo'lsa teskari B→A qatori ham yaratiladi. data: { items: WordRelation[] }",
  })
  @ApiCreatedResponse({ description: '{ items: WordRelation[] } (1 yoki 2)' })
  @ApiBadRequestResponse({
    description: "O'ziga bog'lash, boshqa tildagi so'z yoki begona ma'no",
  })
  @ApiNotFoundResponse({ description: "So'z topilmadi" })
  @ApiConflictResponse({ description: "Bu bog'lanish allaqachon mavjud" })
  @RequirePermission(PERMISSIONS.WORD_RELATIONS.CREATE)
  @Post()
  create(@Body() dto: CreateWordRelationDto, @UserId() userId: number) {
    return this.wordRelationService.create(dto, userId);
  }

  @ApiOperation({
    summary: "Bog'lanishni tahrirlash (note, position, meaningId)",
  })
  @ApiOkResponse({ description: 'WordRelation' })
  @ApiBadRequestResponse({ description: "Ma'no bu so'zga tegishli emas" })
  @ApiNotFoundResponse({ description: "Bog'lanish topilmadi" })
  @RequirePermission(PERMISSIONS.WORD_RELATIONS.UPDATE)
  @Patch(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateWordRelationDto,
  ) {
    return this.wordRelationService.update(id, dto);
  }

  @ApiOperation({
    summary: "Bog'lanishni o'chirish",
    description:
      "pair=true (default): simmetrik turlarda teskari qator ham o'chiriladi. data: { count }",
  })
  @ApiOkResponse({ description: '{ count }' })
  @ApiNotFoundResponse({ description: "Bog'lanish topilmadi" })
  @RequirePermission(PERMISSIONS.WORD_RELATIONS.DELETE)
  @Delete(':id')
  remove(
    @Param('id', ParseIntPipe) id: number,
    @Query() query: DeleteWordRelationQueryDto,
  ) {
    return this.wordRelationService.remove(id, query.pair);
  }
}
