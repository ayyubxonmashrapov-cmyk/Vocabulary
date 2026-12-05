import { Module } from '@nestjs/common';
import { PartOfSpeechController } from './part-of-speech.controller';
import { PartOfSpeechService } from './part-of-speech.service';

@Module({
  controllers: [PartOfSpeechController],
  providers: [PartOfSpeechService],
})
export class PartOfSpeechModule {}
