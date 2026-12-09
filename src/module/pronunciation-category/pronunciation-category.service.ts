import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from '../../core/config';
import { Prisma } from '../../../generated/prisma/client';
import { successRes } from '../../common/helper/success-response';
import { getPagination, paginatedRes } from '../../common/helper/pagination';
import { ensureExists } from '../../common/helper/ensure-exists';
import { CreatePronunciationCategoryDto } from './dto/create-pronunciation-category.dto';
import { UpdatePronunciationCategoryDto } from './dto/update-pronunciation-category.dto';
import { QueryPronunciationCategoryDto } from './dto/query-pronunciation-category.dto';

@Injectable()
export class PronunciationCategoryService {
  constructor(private readonly db: PrismaService) {}

  async create(dto: CreatePronunciationCategoryDto) {
    await this.ensureLanguage(dto.languageId);
    await this.ensureTitleFree(dto.languageId, dto.title);
    const item = await this.db.pronunciationCategory.create({ data: dto });
    return successRes(item, 201);
  }

  async findAll(query: QueryPronunciationCategoryDto) {
    const where: Prisma.PronunciationCategoryWhereInput = {
      languageId: query.languageId,
      ...(query.search && {
        title: { contains: query.search, mode: 'insensitive' },
      }),
    };
    const [items, total] = await this.db.$transaction([
      this.db.pronunciationCategory.findMany({
        where,
        orderBy: [{ languageId: 'asc' }, { position: 'asc' }, { id: 'asc' }],
        ...getPagination(query),
      }),
      this.db.pronunciationCategory.count({ where }),
    ]);
    return paginatedRes(items, total, query);
  }

  async findOne(id: number) {
    const item = await this.db.pronunciationCategory.findUnique({
      where: { id },
      include: { language: true },
    });
    if (!item) {
      throw new NotFoundException('Talaffuz kategoriyasi topilmadi');
    }
    return successRes(item);
  }

  async update(id: number, dto: UpdatePronunciationCategoryDto) {
    const current = await this.getOrThrow(id);
    const languageId = dto.languageId ?? current.languageId;
    const title = dto.title ?? current.title;
    if (languageId !== current.languageId) {
      await this.ensureLanguage(languageId);
      const pronunciations = await this.db.pronunciation.count({
        where: { categoryId: id },
      });
      if (pronunciations) {
        throw new BadRequestException(
          `Talaffuz kategoriyasining tilini o'zgartirib bo'lmaydi: unga ${pronunciations} ta talaffuz bog'langan`,
        );
      }
    }
    if (languageId !== current.languageId || title !== current.title) {
      await this.ensureTitleFree(languageId, title, id);
    }
    const item = await this.db.pronunciationCategory.update({
      where: { id },
      data: dto,
    });
    return successRes(item);
  }

  async remove(id: number) {
    await this.getOrThrow(id);
    const pronunciations = await this.db.pronunciation.count({
      where: { categoryId: id },
    });
    if (pronunciations) {
      throw new ConflictException(
        `Kategoriyani o'chirib bo'lmaydi: unga ${pronunciations} ta talaffuz bog'langan`,
      );
    }
    await this.db.pronunciationCategory.delete({ where: { id } });
    return successRes({});
  }

  private async getOrThrow(id: number) {
    const item = await this.db.pronunciationCategory.findUnique({
      where: { id },
    });
    if (!item) {
      throw new NotFoundException('Talaffuz kategoriyasi topilmadi');
    }
    return item;
  }

  private ensureLanguage(languageId: number) {
    return ensureExists(
      this.db.language,
      { id: languageId },
      `Til topilmadi (languageId=${languageId})`,
    );
  }

  private async ensureTitleFree(
    languageId: number,
    title: string,
    exceptId?: number,
  ) {
    const exists = await this.db.pronunciationCategory.findFirst({
      where: { languageId, title, ...(exceptId && { NOT: { id: exceptId } }) },
      select: { id: true },
    });
    if (exists) {
      throw new ConflictException(
        `Bu tilda '${title}' nomli talaffuz kategoriyasi allaqachon mavjud`,
      );
    }
  }
}
