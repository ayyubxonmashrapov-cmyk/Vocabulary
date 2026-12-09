import { Controller, Get, UseGuards } from '@nestjs/common';
import { ApiOkResponse, ApiOperation, ApiTags } from '@nestjs/swagger';
import { AuthGuard } from '../../common/guard/jwt-auth.guard';
import { RolesGuard } from '../../common/guard/roles.guard';
import { PermissionGuard } from '../../common/guard/permission.guard';
import { ApiAuth } from '../../common/decorator/api-auth.decorator';
import { DiscoveryService } from './discovery.service';

/** Agent D (Discovery). Qolgan controllerlar (history, search) ham shu papkada. */
@ApiTags('Word of the day')
@ApiAuth()
@UseGuards(AuthGuard, RolesGuard, PermissionGuard)
@Controller('word-of-the-day')
export class WordOfTheDayController {
  constructor(private readonly discoveryService: DiscoveryService) {}

  @ApiOperation({ summary: "Bugungi kun so'zi (placeholder)" })
  @ApiOkResponse({ description: '{ date, word }' })
  @Get()
  today() {
    return this.discoveryService.wordOfTheDay();
  }
}
