import { Module } from '@nestjs/common';
import { WordListController } from './word-list.controller';
import { SavedController } from './saved.controller';
import { WordListService } from './word-list.service';

/** Agent L (Lists). Yangi controller/providerlarni shu yerga qo'shing (app.module.ts ga emas). */
@Module({
  controllers: [WordListController, SavedController],
  providers: [WordListService],
  exports: [WordListService],
})
export class WordListModule {}
