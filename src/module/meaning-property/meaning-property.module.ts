import { Module } from '@nestjs/common';
import { MeaningPropertyController } from './meaning-property.controller';
import { MeaningPropertyService } from './meaning-property.service';

@Module({
  controllers: [MeaningPropertyController],
  providers: [MeaningPropertyService],
})
export class MeaningPropertyModule {}
