import { Module } from '@nestjs/common';
import { StudyController } from './study.controller';
import { StudyService } from './study.service';
import { QuizController } from './quiz.controller';
import { QuizService } from './quiz.service';
import { ProgressController } from './progress.controller';
import { ProgressService } from './progress.service';

/** Agent S (Study): flashcards (SM-2), quiz, progress. ActivityService global — import shart emas. */
@Module({
  controllers: [StudyController, QuizController, ProgressController],
  providers: [StudyService, QuizService, ProgressService],
})
export class StudyModule {}
