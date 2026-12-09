import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../core/config';
import { successRes } from '../../common/helper/success-response';
import { dayToDate, tashkentDay } from '../../common/helper/date';

/** Agent D (Discovery): word of the day, history, search. Phase 0 placeholder. */
@Injectable()
export class DiscoveryService {
  constructor(private readonly db: PrismaService) {}

  // TODO(Agent D): yo'q bo'lsa avtomatik tanlash, so'z ma'lumotlari bilan qaytarish
  async wordOfTheDay(day: string = tashkentDay()) {
    const row = await this.db.wordOfTheDay.findUnique({
      where: { date: dayToDate(day) },
    });
    return successRes({ date: day, word: row ? { id: row.wordId } : null });
  }
}
