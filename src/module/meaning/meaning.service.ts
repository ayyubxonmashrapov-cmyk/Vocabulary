import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from '../../core/config';
import { Prisma } from '../../../generated/prisma/client';
import { successRes } from '../../common/helper/success-response';
import { getPagination, paginatedRes } from '../../common/helper/pagination';
import { ensureExists } from '../../common/helper/ensure-exists';
import { normalizeText } from '../../common/helper/normalize';
import { CreateMeaningDto } from './dto/create-meaning.dto';
import { UpdateMeaningDto } from './dto/update-meaning.dto';
import { QueryMeaningDto } from './dto/query-meaning.dto';

@Injectable()
export class MeaningService {
  constructor(private readonly db: PrismaService) {}

  async create(dto: CreateMeaningDto) {
    await this.ensureWord(dto.wordId);
    // Teskari qidiruv (/search/meanings) uchun: o'zbek apostroflari bitta shaklda
    const normalizedValue = normalizeText(dto.normalizedValue || dto.value);
    const meaning = await this.db.meaning.create({
      data: { ...dto, normalizedValue },
    });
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
      await this.ensurePropertiesMatch(id, dto.wordId);
    }
    const data: Prisma.MeaningUncheckedUpdateInput = { ...dto };
    if (dto.value !== undefined || dto.normalizedValue !== undefined) {
      data.normalizedValue = normalizeText(
        dto.normalizedValue || dto.value || current.value,
      );
    }
    const meaning = await this.db.meaning.update({ where: { id }, data });
    return successRes(meaning);
  }

  async remove(id: number) {
    await this.getOrThrow(id);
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

  /**
   * Ma'no boshqa so'zga ko'chirilganda unga biriktirilgan xususiyatlar
   * kategoriyasi yangi so'zning turkumiga bog'langan bo'lishi kerak.
   */
  private async ensurePropertiesMatch(meaningId: number, wordId: number) {
    const word = await this.db.word.findUnique({
      where: { id: wordId },
      select: { partOfSpeechId: true },
    });
    if (!word) {
      throw new NotFoundException(`So'z topilmadi (wordId=${wordId})`);
    }
    const mismatch = await this.db.meaningProperty.findFirst({
      where: {
        meaningId,
        property: {
          category: {
            partsOfSpeech: { none: { partOfSpeechId: word.partOfSpeechId } },
          },
        },
      },
      select: { propertyId: true },
    });
    if (mismatch) {
      throw new BadRequestException(
        `Ma'noga biriktirilgan xususiyat (propertyId=${mismatch.propertyId}) yangi so'zning turkumiga mos emas. Avval uni olib tashlang`,
      );
    }
  }

  private ensureWord(wordId: number) {
    return ensureExists(
      this.db.word,
      { id: wordId },
      `So'z topilmadi (wordId=${wordId})`,
    );
  }
}
