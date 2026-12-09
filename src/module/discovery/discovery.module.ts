import { Module } from '@nestjs/common';
import { DiscoveryService } from './discovery.service';
import { HistoryService } from './history.service';
import { SearchService } from './search.service';
import { WordOfTheDayController } from './word-of-the-day.controller';
import { HistoryController } from './history.controller';
import { SearchController } from './search.controller';

/** Agent D (Discovery): kun so'zi, tarix (me/history), qidiruv (search). */
@Module({
  controllers: [WordOfTheDayController, HistoryController, SearchController],
  providers: [DiscoveryService, HistoryService, SearchService],
})
export class DiscoveryModule {}
