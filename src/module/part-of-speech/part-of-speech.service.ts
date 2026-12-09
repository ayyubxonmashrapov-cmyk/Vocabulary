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
import { CreatePartOfSpeechDto } from './dto/create-part-of-speech.dto';
import { UpdatePartOfSpeechDto } from './dto/update-part-of-speech.dto';
import { QueryPartOfSpeechDto } from './dto/query-part-of-speech.dto';

@Injectable()
export class PartOfSpeechService {
  constructor(private readonly db: PrismaService) {}

  async create(dto: CreatePartOfSpeechDto) {
    await this.ensureLanguage(dto.languageId);
    await this.ensureTitleFree(dto.languageId, dto.title);
    const item = await this.db.partOfSpeech.create({ data: dto });
    return successRes(item, 201);
  }

  async findAll(query: QueryPartOfSpeechDto) {
    const where: Prisma.PartOfSpeechWhereInput = {
      languageId: query.languageId,
      ...(query.search && {
        title: { contains: query.search, mode: 'insensitive' },
      }),
    };
    const [items, total] = await this.db.$transaction([
      this.db.partOfSpeech.findMany({
        where,
        orderBy: [{ languageId: 'asc' }, { position: 'asc' }, { id: 'asc' }],
        ...getPagination(query),
      }),
      this.db.partOfSpeech.count({ where }),
    ]);
    return paginatedRes(items, total, query);
  }

  async findOne(id: number) {
    const item = await this.db.partOfSpeech.findUnique({
      where: { id },
      include: { language: true },
    });
    if (!item) {
      throw new NotFoundException("So'z turkumi topilmadi");
    }
    return successRes(item);
  }

  async update(id: number, dto: UpdatePartOfSpeechDto) {
    const current = await this.getOrThrow(id);
    const languageId = dto.languageId ?? current.languageId;
    const title = dto.title ?? current.title;
    if (languageId !== current.languageId) {
      await this.ensureLanguage(languageId);
      await this.ensureLanguageChangeable(id);
    }
    if (languageId !== current.languageId || title !== current.title) {
      await this.ensureTitleFree(languageId, title, id);
    }
    const item = await this.db.partOfSpeech.update({
      where: { id },
      data: dto,
    });
    return successRes(item);
  }

  async remove(id: number) {
    await this.getOrThrow(id);
    const words = await this.db.word.count({ where: { partOfSpeechId: id } });
    if (words) {
      throw new ConflictException(
        `So'z turkumini o'chirib bo'lmaydi: unga ${words} ta so'z bog'langan`,
      );
    }
    await this.db.partOfSpeech.delete({ where: { id } });
    return successRes({});
  }

  private async getOrThrow(id: number) {
    const item = await this.db.partOfSpeech.findUnique({ where: { id } });
    if (!item) {
      throw new NotFoundException("So'z turkumi topilmadi");
    }
    return item;
  }

  private async ensureLanguageChangeable(id: number) {
    const [words, links] = await Promise.all([
      this.db.word.count({ where: { partOfSpeechId: id } }),
      this.db.partOfSpeechPropertyCategory.count({
        where: { partOfSpeechId: id },
      }),
    ]);
    if (words || links) {
      throw new BadRequestException(
        `So'z turkumining tilini o'zgartirib bo'lmaydi: unga ${words} ta so'z va ${links} ta xususiyat kategoriyasi bog'langan`,
      );
    }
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
    const exists = await this.db.partOfSpeech.findFirst({
      where: { languageId, title, ...(exceptId && { NOT: { id: exceptId } }) },
      select: { id: true },
    });
    if (exists) {
      throw new ConflictException(
        `Bu tilda '${title}' nomli so'z turkumi allaqachon mavjud`,
      );
    }
  }
}
