import { Module } from '@nestjs/common';
import { MeaningController } from './meaning.controller';
import { MeaningService } from './meaning.service';

@Module({
  controllers: [MeaningController],
  providers: [MeaningService],
})
export class MeaningModule {}
