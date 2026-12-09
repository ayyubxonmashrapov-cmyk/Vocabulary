import { Controller, Get, UseGuards } from '@nestjs/common';
import { ApiOkResponse, ApiOperation, ApiTags } from '@nestjs/swagger';
import { AuthGuard } from '../../common/guard/jwt-auth.guard';
import { RolesGuard } from '../../common/guard/roles.guard';
import { PermissionGuard } from '../../common/guard/permission.guard';
import { ApiAuth } from '../../common/decorator/api-auth.decorator';
import { UserId } from '../../common/decorator/current-user.decorator';
import { WordListService } from './word-list.service';

/** Agent L (Lists). Endpointlar ro'yxati: docs/learner-features-contract.md */
@ApiTags('Word lists')
@ApiAuth()
@UseGuards(AuthGuard, RolesGuard, PermissionGuard)
@Controller('word-lists')
export class WordListController {
  constructor(private readonly wordListService: WordListService) {}

  @ApiOperation({ summary: "Mening so'z ro'yxatlarim (placeholder)" })
  @ApiOkResponse({ description: '{ items: WordList[] }' })
  @Get()
  findMine(@UserId() userId: number) {
    return this.wordListService.findMine(userId);
  }
}
