import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from '../../core/config';
import { Prisma } from '../../../generated/prisma/client';
import { successRes } from '../../common/helper/success-response';
import { getPagination, paginatedRes } from '../../common/helper/pagination';
import { CreatePronunciationDto } from './dto/create-pronunciation.dto';
import { UpdatePronunciationDto } from './dto/update-pronunciation.dto';
import { QueryPronunciationDto } from './dto/query-pronunciation.dto';

@Injectable()
export class PronunciationService {
  constructor(private readonly db: PrismaService) {}

  async create(dto: CreatePronunciationDto) {
    await this.validateRelations(dto.wordId, dto.categoryId);
    const pronunciation = await this.db.pronunciation.create({ data: dto });
    return successRes(pronunciation, 201);
  }

  async findAll(query: QueryPronunciationDto) {
    const where: Prisma.PronunciationWhereInput = {
      wordId: query.wordId,
      categoryId: query.categoryId,
    };
    const [items, total] = await this.db.$transaction([
      this.db.pronunciation.findMany({
        where,
        include: { category: { select: { id: true, title: true } } },
        orderBy: [{ wordId: 'asc' }, { category: { position: 'asc' } }],
        ...getPagination(query),
      }),
      this.db.pronunciation.count({ where }),
    ]);
    return paginatedRes(items, total, query);
  }

  async findOne(id: number) {
    const pronunciation = await this.db.pronunciation.findUnique({
      where: { id },
      include: {
        word: { select: { id: true, value: true } },
        category: true,
      },
    });
    if (!pronunciation) {
      throw new NotFoundException('Talaffuz topilmadi');
    }
    return successRes(pronunciation);
  }

  async update(id: number, dto: UpdatePronunciationDto) {
    const current = await this.getOrThrow(id);
    const wordId = dto.wordId ?? current.wordId;
    const categoryId = dto.categoryId ?? current.categoryId;
    if (wordId !== current.wordId || categoryId !== current.categoryId) {
      await this.validateRelations(wordId, categoryId);
    }
    const pronunciation = await this.db.pronunciation.update({
      where: { id },
      data: dto,
    });
    return successRes(pronunciation);
  }

  async remove(id: number) {
    await this.getOrThrow(id);
    await this.db.pronunciation.delete({ where: { id } });
    return successRes({});
  }

  private async getOrThrow(id: number) {
    const pronunciation = await this.db.pronunciation.findUnique({
      where: { id },
    });
    if (!pronunciation) {
      throw new NotFoundException('Talaffuz topilmadi');
    }
    return pronunciation;
  }

  // so'z va kategoriya mavjud va bir tilga tegishli bo'lishi kerak
  private async validateRelations(wordId: number, categoryId: number) {
    const [word, category] = await Promise.all([
      this.db.word.findUnique({
        where: { id: wordId },
        select: { dictionary: { select: { sourceLanguageId: true } } },
      }),
      this.db.pronunciationCategory.findUnique({
        where: { id: categoryId },
        select: { languageId: true },
      }),
    ]);
    if (!word) {
      throw new NotFoundException(`So'z topilmadi (wordId=${wordId})`);
    }
    if (!category) {
      throw new NotFoundException(
        `Talaffuz kategoriyasi topilmadi (categoryId=${categoryId})`,
      );
    }
    if (category.languageId !== word.dictionary.sourceLanguageId) {
      throw new BadRequestException(
        "Talaffuz kategoriyasi so'zning tiliga tegishli emas",
      );
    }
  }
}
