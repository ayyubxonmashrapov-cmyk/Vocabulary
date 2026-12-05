import { Module } from '@nestjs/common';
import { PronunciationCategoryController } from './pronunciation-category.controller';
import { PronunciationCategoryService } from './pronunciation-category.service';

@Module({
  controllers: [PronunciationCategoryController],
  providers: [PronunciationCategoryService],
})
export class PronunciationCategoryModule {}
