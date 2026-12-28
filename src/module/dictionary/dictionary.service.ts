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
import { CreateDictionaryDto } from './dto/create-dictionary.dto';
import { UpdateDictionaryDto } from './dto/update-dictionary.dto';
import { QueryDictionaryDto } from './dto/query-dictionary.dto';

const LANGUAGE_SELECT = { select: { id: true, title: true, shortCode: true } };

@Injectable()
export class DictionaryService {
  constructor(private readonly db: PrismaService) {}

  async create(dto: CreateDictionaryDto) {
    await this.ensureLanguages(dto.sourceLanguageId, dto.targetLanguageId);
    const dictionary = await this.db.dictionary.create({ data: dto });
    return successRes(dictionary, 201);
  }

  /** `guest` — tizimga kirmagan: faqat faol lug'atlar */
  async findAll(query: QueryDictionaryDto, guest = false) {
    const where: Prisma.DictionaryWhereInput = {
      sourceLanguageId: query.sourceLanguageId,
      targetLanguageId: query.targetLanguageId,
      isActive: query.isActive,
      ...(guest && { AND: { isActive: true } }),
      ...(query.search && {
        title: { contains: query.search, mode: 'insensitive' },
      }),
    };
    const [items, total] = await this.db.$transaction([
      this.db.dictionary.findMany({
        where,
        include: {
          sourceLanguage: LANGUAGE_SELECT,
          targetLanguage: LANGUAGE_SELECT,
        },
        orderBy: { id: 'asc' },
        ...getPagination(query),
      }),
      this.db.dictionary.count({ where }),
    ]);
    return paginatedRes(items, total, query);
  }

  async findOne(id: number, guest = false) {
    const dictionary = await this.db.dictionary.findUnique({
      where: { id, ...(guest && { isActive: true }) },
      include: {
        sourceLanguage: LANGUAGE_SELECT,
        targetLanguage: LANGUAGE_SELECT,
      },
    });
    if (!dictionary) {
      throw new NotFoundException("Lug'at topilmadi");
    }
    return successRes(dictionary);
  }

  async update(id: number, dto: UpdateDictionaryDto) {
    const current = await this.getOrThrow(id);
    await this.ensureLanguages(dto.sourceLanguageId, dto.targetLanguageId);
    if (
      dto.sourceLanguageId !== undefined &&
      dto.sourceLanguageId !== current.sourceLanguageId
    ) {
      // So'zlarning so'z turkumi va talaffuz kategoriyalari manba tilga bog'langan
      const words = await this.db.word.count({ where: { dictionaryId: id } });
      if (words > 0) {
        throw new BadRequestException(
          `Lug'atda ${words} ta so'z mavjud, shuning uchun manba tilini o'zgartirib bo'lmaydi. Avval so'zlarni o'chiring yoki boshqa lug'atga ko'chiring`,
        );
      }
    }
    const dictionary = await this.db.dictionary.update({
      where: { id },
      data: dto,
    });
    return successRes(dictionary);
  }

  async remove(id: number) {
    await this.getOrThrow(id);
    await this.db.dictionary.delete({ where: { id } });
    return successRes({});
  }

  private async getOrThrow(id: number) {
    const dictionary = await this.db.dictionary.findUnique({ where: { id } });
    if (!dictionary) {
      throw new NotFoundException("Lug'at topilmadi");
    }
    return dictionary;
  }

  private async ensureLanguages(sourceId?: number, targetId?: number) {
    if (sourceId) {
      await ensureExists(
        this.db.language,
        { id: sourceId },
        `Manba til topilmadi (sourceLanguageId=${sourceId})`,
      );
    }
    if (targetId && targetId !== sourceId) {
      await ensureExists(
        this.db.language,
        { id: targetId },
        `Tarjima tili topilmadi (targetLanguageId=${targetId})`,
      );
    }
  }
}
