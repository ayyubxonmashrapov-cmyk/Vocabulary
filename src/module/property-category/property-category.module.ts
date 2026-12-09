import { Module } from '@nestjs/common';
import { PropertyCategoryController } from './property-category.controller';
import { PropertyCategoryService } from './property-category.service';

@Module({
  controllers: [PropertyCategoryController],
  providers: [PropertyCategoryService],
})
export class PropertyCategoryModule {}
