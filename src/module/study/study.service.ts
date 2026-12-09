import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../core/config';
import { successRes } from '../../common/helper/success-response';
import { ActivityService } from '../activity/activity.service';

/** Agent S (Study): flashcards (SM-2), quiz, progress. Phase 0 placeholder. */
@Injectable()
export class StudyService {
  constructor(
    private readonly db: PrismaService,
    private readonly activity: ActivityService,
  ) {}

  /** Header StreakBadge uchun. Agent S kengaytirishi mumkin, lekin javob shakli contractda. */
  async streak(userId: number) {
    return successRes(await this.activity.getSummary(userId));
  }

  // TODO(Agent S): kartalar soni bo'yicha xulosa (new/learning/mature/dueToday)
  async cardsSummary(userId: number) {
    const total = await this.db.reviewCard.count({ where: { userId } });
    return successRes({ total });
  }
}
