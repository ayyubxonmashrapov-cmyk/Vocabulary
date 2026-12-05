import { Module } from '@nestjs/common';
import { PosPropertyCategoryController } from './pos-property-category.controller';
import { PosPropertyCategoryService } from './pos-property-category.service';

@Module({
  controllers: [PosPropertyCategoryController],
  providers: [PosPropertyCategoryService],
})
export class PosPropertyCategoryModule {}
