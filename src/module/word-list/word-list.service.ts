import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../core/config';
import { successRes } from '../../common/helper/success-response';

/** Agent L (Lists) egaligida. Phase 0 placeholder. */
@Injectable()
export class WordListService {
  constructor(private readonly db: PrismaService) {}

  // TODO(Agent L): default "Saqlanganlar" ro'yxatini lazy yaratish, itemCount, CRUD
  async findMine(userId: number) {
    const items = await this.db.wordList.findMany({
      where: { userId },
      orderBy: [{ isDefault: 'desc' }, { createdAt: 'asc' }],
    });
    return successRes({ items });
  }
}
