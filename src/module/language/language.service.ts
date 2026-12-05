import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from '../../core/config';
import { Prisma } from '../../../generated/prisma/client';
import { successRes } from '../../common/helper/success-response';
import { getPagination, paginatedRes } from '../../common/helper/pagination';
import { CreateLanguageDto } from './dto/create-language.dto';
import { UpdateLanguageDto } from './dto/update-language.dto';
import { QueryLanguageDto } from './dto/query-language.dto';

@Injectable()
export class LanguageService {
  constructor(private readonly db: PrismaService) {}

  async create(dto: CreateLanguageDto) {
    await this.ensureUnique(dto);
    const language = await this.db.language.create({ data: dto });
    return successRes(language, 201);
  }

  async findAll(query: QueryLanguageDto) {
    const where: Prisma.LanguageWhereInput = query.search
      ? {
          OR: [
            { title: { contains: query.search, mode: 'insensitive' } },
            { nativeTitle: { contains: query.search, mode: 'insensitive' } },
            { shortCode: { contains: query.search, mode: 'insensitive' } },
          ],
        }
      : {};
    const [items, total] = await this.db.$transaction([
      this.db.language.findMany({
        where,
        orderBy: { id: 'asc' },
        ...getPagination(query),
      }),
      this.db.language.count({ where }),
    ]);
    return paginatedRes(items, total, query);
  }

  async findOne(id: number) {
    return successRes(await this.getOrThrow(id));
  }

  async update(id: number, dto: UpdateLanguageDto) {
    await this.getOrThrow(id);
    await this.ensureUnique(dto, id);
    const language = await this.db.language.update({
      where: { id },
      data: dto,
    });
    return successRes(language);
  }

  async remove(id: number) {
    await this.getOrThrow(id);
    // dictionaries.source/target_language_id da onDelete: Cascade yo'q
    const dictionaries = await this.db.dictionary.count({
      where: { OR: [{ sourceLanguageId: id }, { targetLanguageId: id }] },
    });
    if (dictionaries) {
      throw new ConflictException(
        `Tilni o'chirib bo'lmaydi: unga ${dictionaries} ta lug'at bog'langan`,
      );
    }
    // parts_of_speech, property_categories, pronunciation_categories Cascade orqali o'chadi
    await this.db.language.delete({ where: { id } });
    return successRes({});
  }

  private async getOrThrow(id: number) {
    const language = await this.db.language.findUnique({ where: { id } });
    if (!language) {
      throw new NotFoundException('Til topilmadi');
    }
    return language;
  }

  private async ensureUnique(
    dto: { title?: string; nativeTitle?: string; shortCode?: string },
    exceptId?: number,
  ) {
    const fields = ['title', 'nativeTitle', 'shortCode'] as const;
    for (const field of fields) {
      const value = dto[field];
      if (!value) continue;
      const exists = await this.db.language.findFirst({
        where: {
          [field]: value,
          ...(exceptId && { NOT: { id: exceptId } }),
        },
        select: { id: true },
      });
      if (exists) {
        throw new ConflictException(
          `${field} = '${value}' bo'lgan til allaqachon mavjud`,
        );
      }
    }
  }
}
