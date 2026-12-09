import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../core/config';
import { successRes } from '../../common/helper/success-response';

/** Agent R (Relations). Phase 0 placeholder. */
@Injectable()
export class WordRelationService {
  constructor(private readonly db: PrismaService) {}

  // TODO(Agent R): turlar bo'yicha guruhlash, related word ma'lumotlari, admin CRUD
  async findForWord(wordId: number) {
    const items = await this.db.wordRelation.findMany({
      where: { wordId },
      orderBy: [{ type: 'asc' }, { position: 'asc' }, { id: 'asc' }],
    });
    return successRes({ items });
  }
}
