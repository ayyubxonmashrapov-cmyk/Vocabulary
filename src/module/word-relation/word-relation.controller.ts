import {
  Controller,
  Get,
  ParseIntPipe,
  Query,
  UseGuards,
} from '@nestjs/common';
import { ApiOkResponse, ApiOperation, ApiTags } from '@nestjs/swagger';
import { AuthGuard } from '../../common/guard/jwt-auth.guard';
import { RolesGuard } from '../../common/guard/roles.guard';
import { PermissionGuard } from '../../common/guard/permission.guard';
import { ApiAuth } from '../../common/decorator/api-auth.decorator';
import { WordRelationService } from './word-relation.service';

/** Agent R (Relations). Mutatsiyalar: @RequirePermission(PERMISSIONS.WORD_RELATIONS.*) */
@ApiTags('Word relations')
@ApiAuth()
@UseGuards(AuthGuard, RolesGuard, PermissionGuard)
@Controller('word-relations')
export class WordRelationController {
  constructor(private readonly wordRelationService: WordRelationService) {}

  @ApiOperation({ summary: "So'zning bog'lanishlari (placeholder)" })
  @ApiOkResponse({ description: '{ items: WordRelation[] }' })
  @Get()
  findForWord(@Query('wordId', ParseIntPipe) wordId: number) {
    return this.wordRelationService.findForWord(wordId);
  }
}
