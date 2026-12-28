import { Controller, Get, Query, UseGuards } from '@nestjs/common';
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
import { Public } from '../../common/decorator/public.decorator';
import { IsGuest } from '../../common/decorator/current-user.decorator';
import { SearchService } from './search.service';
import {
  DidYouMeanQueryDto,
  SearchMeaningsQueryDto,
  SuggestQueryDto,
} from './dto/search.dto';

const WORD_BRIEF_DOC =
  'WordBrief = { id, value, dictionaryId, partOfSpeech { id, title }, firstMeaning { id, shortValue, value, cefrLevel } | null }';

/** Agent D (Discovery): qidiruv yordamchilari. `/words/:id` bilan to'qnashmasligi uchun alohida controller. */
@ApiTags('Search')
@ApiAuth()
@Public()
@UseGuards(AuthGuard, RolesGuard, PermissionGuard)
@Controller('search')
export class SearchController {
  constructor(private readonly searchService: SearchService) {}

  @ApiOperation({
    summary: 'Autocomplete takliflari',
    description: `q normalizeText bilan normalizatsiya qilinadi (o‘/oʻ/o’ → o'). Avval normalizedValue prefiksi (uzunlik, keyin alifbo), joy qolsa ma'no shortValue prefiksi, so'ng pg_trgm o'xshashligi (≥3 belgi). dictionaryId berilmasa faqat faol lug'atlar. ${WORD_BRIEF_DOC}; match: 'prefix' | 'fuzzy' | 'meaning'`,
  })
  @ApiOkResponse({ description: '{ items: Array<WordBrief & { match }> }' })
  @ApiBadRequestResponse({ description: "q bo'sh yoki juda uzun" })
  @Get('suggest')
  suggest(@Query() query: SuggestQueryDto, @IsGuest() guest: boolean) {
    return this.searchService.suggest(query, guest);
  }

  @ApiOperation({
    summary: '"Balki shuni nazarda tutgandirsiz" takliflari',
    description: `pg_trgm similarity bo'yicha o'xshash so'zlar (aynan mosi chiqarilmaydi, bir xil yozilganlar bitta). ${WORD_BRIEF_DOC}`,
  })
  @ApiOkResponse({ description: '{ items: Array<WordBrief & { score }> }' })
  @Get('did-you-mean')
  didYouMean(@Query() query: DidYouMeanQueryDto, @IsGuest() guest: boolean) {
    return this.searchService.didYouMean(query, guest);
  }

  @ApiOperation({
    summary: "Ma'nolar ichida qidiruv (teskari qidiruv)",
    description:
      'Ma\'no matni yoki qisqa qiymatida qidiradi (masalan "kitob" → book). Filtrlar: dictionaryId, partOfSpeechId, cefr',
  })
  @ApiOkResponse({
    description:
      'items: [{ meaning: { id, shortValue, value, cefrLevel }, word: { id, value, dictionaryId, partOfSpeech { id, title } } }], meta',
  })
  @Get('meanings')
  meanings(@Query() query: SearchMeaningsQueryDto, @IsGuest() guest: boolean) {
    return this.searchService.meanings(query, guest);
  }
}
