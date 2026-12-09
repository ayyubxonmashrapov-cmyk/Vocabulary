import { Module } from '@nestjs/common';
import { StudyController } from './study.controller';
import { StudyService } from './study.service';

/** Agent S (Study). ActivityService global — import shart emas. */
@Module({
  controllers: [StudyController],
  providers: [StudyService],
})
export class StudyModule {}
