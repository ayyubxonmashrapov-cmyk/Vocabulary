import { Module } from '@nestjs/common';
import { DiscoveryService } from './discovery.service';
import { WordOfTheDayController } from './word-of-the-day.controller';

/** Agent D (Discovery). HistoryController ('me/history') va SearchController ('search') ni shu yerga qo'shing. */
@Module({
  controllers: [WordOfTheDayController],
  providers: [DiscoveryService],
})
export class DiscoveryModule {}
