import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../core/config';
import { Prisma } from '../../../generated/prisma/client';
import { successRes } from '../../common/helper/success-response';
import { getPagination, paginatedRes } from '../../common/helper/pagination';
import { ensureExists } from '../../common/helper/ensure-exists';
import { CreateMeaningDto } from './dto/create-meaning.dto';
import { UpdateMeaningDto } from './dto/update-meaning.dto';
import { QueryMeaningDto } from './dto/query-meaning.dto';

@Injectable()
export class MeaningService {
  constructor(private readonly db: PrismaService) {}

  async create(dto: CreateMeaningDto) {
    await this.ensureWord(dto.wordId);
    const meaning = await this.db.meaning.create({ data: dto });
    return successRes(meaning, 201);
  }

  async findAll(query: QueryMeaningDto) {
    const where: Prisma.MeaningWhereInput = {
      wordId: query.wordId,
      cefrLevel: query.cefrLevel,
      ...(query.search && {
        OR: [
          { value: { contains: query.search, mode: 'insensitive' } },
          { shortValue: { contains: query.search, mode: 'insensitive' } },
        ],
      }),
    };
    const [items, total] = await this.db.$transaction([
      this.db.meaning.findMany({
        where,
        orderBy: [{ wordId: 'asc' }, { position: 'asc' }, { id: 'asc' }],
        ...getPagination(query),
      }),
      this.db.meaning.count({ where }),
    ]);
    return paginatedRes(items, total, query);
  }

  async findOne(id: number) {
    const meaning = await this.db.meaning.findUnique({
      where: { id },
      include: {
        word: { select: { id: true, value: true } },
        examples: true,
        properties: { select: { property: true } },
      },
    });
    if (!meaning) {
      throw new NotFoundException("Ma'no topilmadi");
    }
    return successRes(meaning);
  }

  async update(id: number, dto: UpdateMeaningDto) {
    const current = await this.getOrThrow(id);
    if (dto.wordId && dto.wordId !== current.wordId) {
      await this.ensureWord(dto.wordId);
    }
    const meaning = await this.db.meaning.update({ where: { id }, data: dto });
    return successRes(meaning);
  }

  async remove(id: number) {
    await this.getOrThrow(id);
    // examples va meaning_properties Cascade orqali o'chadi
    await this.db.meaning.delete({ where: { id } });
    return successRes({});
  }

  private async getOrThrow(id: number) {
    const meaning = await this.db.meaning.findUnique({ where: { id } });
    if (!meaning) {
      throw new NotFoundException("Ma'no topilmadi");
    }
    return meaning;
  }

  private ensureWord(wordId: number) {
    return ensureExists(
      this.db.word,
      { id: wordId },
      `So'z topilmadi (wordId=${wordId})`,
    );
  }
}
