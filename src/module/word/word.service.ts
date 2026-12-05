import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from '../../core/config';
import { Prisma } from '../../../generated/prisma/client';
import { successRes } from '../../common/helper/success-response';
import { getPagination, paginatedRes } from '../../common/helper/pagination';
import { CreateWordDto } from './dto/create-word.dto';
import { UpdateWordDto } from './dto/update-word.dto';
import { QueryWordDto } from './dto/query-word.dto';

const normalize = (value: string) => value.trim().toLowerCase();

@Injectable()
export class WordService {
  constructor(private readonly db: PrismaService) {}

  async create(dto: CreateWordDto) {
    await this.validateRelations(dto.dictionaryId, dto.partOfSpeechId);
    // so'z qo'shish va dictionaries.word_count ni oshirish bitta tranzaksiyada
    const word = await this.db.$transaction(async (tx) => {
      const created = await tx.word.create({
        data: {
          ...dto,
          normalizedValue: dto.normalizedValue ?? normalize(dto.value),
        },
      });
      await tx.dictionary.update({
        where: { id: dto.dictionaryId },
        data: { wordCount: { increment: 1 } },
      });
      return created;
    });
    return successRes(word, 201);
  }

  async findAll(query: QueryWordDto) {
    const where: Prisma.WordWhereInput = {
      dictionaryId: query.dictionaryId,
      partOfSpeechId: query.partOfSpeechId,
      ...(query.search && {
        OR: [
          { value: { contains: query.search, mode: 'insensitive' } },
          {
            normalizedValue: {
              contains: normalize(query.search),
              mode: 'insensitive',
            },
          },
        ],
      }),
    };
    const [items, total] = await this.db.$transaction([
      this.db.word.findMany({
        where,
        include: { partOfSpeech: { select: { id: true, title: true } } },
        orderBy: { normalizedValue: 'asc' },
        ...getPagination(query),
      }),
      this.db.word.count({ where }),
    ]);
    return paginatedRes(items, total, query);
  }

  async findOne(id: number) {
    const word = await this.db.word.findUnique({
      where: { id },
      include: {
        dictionary: { select: { id: true, title: true } },
        partOfSpeech: { select: { id: true, title: true } },
        meanings: {
          orderBy: { position: 'asc' },
          include: { examples: true },
        },
        pronunciations: true,
      },
    });
    if (!word) {
      throw new NotFoundException("So'z topilmadi");
    }
    return successRes(word);
  }

  async update(id: number, dto: UpdateWordDto) {
    const current = await this.getOrThrow(id);
    const dictionaryId = dto.dictionaryId ?? current.dictionaryId;
    const partOfSpeechId = dto.partOfSpeechId ?? current.partOfSpeechId;
    if (
      dictionaryId !== current.dictionaryId ||
      partOfSpeechId !== current.partOfSpeechId
    ) {
      await this.validateRelations(dictionaryId, partOfSpeechId);
    }
    const data: Prisma.WordUncheckedUpdateInput = { ...dto };
    if (dto.value && !dto.normalizedValue) {
      data.normalizedValue = normalize(dto.value);
    }

    const word = await this.db.$transaction(async (tx) => {
      const updated = await tx.word.update({ where: { id }, data });
      // lug'at almashtirilsa, ikkala lug'atning word_count i to'g'rilanadi
      if (dictionaryId !== current.dictionaryId) {
        await tx.dictionary.update({
          where: { id: current.dictionaryId },
          data: { wordCount: { decrement: 1 } },
        });
        await tx.dictionary.update({
          where: { id: dictionaryId },
          data: { wordCount: { increment: 1 } },
        });
      }
      return updated;
    });
    return successRes(word);
  }

  async remove(id: number) {
    const word = await this.getOrThrow(id);
    // meanings, examples, pronunciations Cascade orqali o'chadi
    await this.db.$transaction([
      this.db.word.delete({ where: { id } }),
      this.db.dictionary.updateMany({
        where: { id: word.dictionaryId, wordCount: { gt: 0 } },
        data: { wordCount: { decrement: 1 } },
      }),
    ]);
    return successRes({});
  }

  private async getOrThrow(id: number) {
    const word = await this.db.word.findUnique({ where: { id } });
    if (!word) {
      throw new NotFoundException("So'z topilmadi");
    }
    return word;
  }

  // lug'at va so'z turkumi mavjud bo'lishi va bir tilga tegishli bo'lishi kerak
  private async validateRelations(dictionaryId: number, partOfSpeechId: number) {
    const [dictionary, partOfSpeech] = await Promise.all([
      this.db.dictionary.findUnique({
        where: { id: dictionaryId },
        select: { sourceLanguageId: true },
      }),
      this.db.partOfSpeech.findUnique({
        where: { id: partOfSpeechId },
        select: { languageId: true },
      }),
    ]);
    if (!dictionary) {
      throw new NotFoundException(
        `Lug'at topilmadi (dictionaryId=${dictionaryId})`,
      );
    }
    if (!partOfSpeech) {
      throw new NotFoundException(
        `So'z turkumi topilmadi (partOfSpeechId=${partOfSpeechId})`,
      );
    }
    if (partOfSpeech.languageId !== dictionary.sourceLanguageId) {
      throw new BadRequestException(
        "So'z turkumi lug'atning manba tiliga tegishli emas",
      );
    }
  }
}
