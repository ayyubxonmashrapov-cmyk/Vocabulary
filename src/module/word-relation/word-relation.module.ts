import { Module } from '@nestjs/common';
import { WordRelationController } from './word-relation.controller';
import { WordRelationService } from './word-relation.service';

/** Agent R (Relations). */
@Module({
  controllers: [WordRelationController],
  providers: [WordRelationService],
})
export class WordRelationModule {}
