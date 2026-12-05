import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from '../../core/config';
import { Prisma } from '../../../generated/prisma/client';
import { successRes } from '../../common/helper/success-response';
import { getPagination, paginatedRes } from '../../common/helper/pagination';
import { ensureExists } from '../../common/helper/ensure-exists';
import { CreatePropertyCategoryDto } from './dto/create-property-category.dto';
import { UpdatePropertyCategoryDto } from './dto/update-property-category.dto';
import { QueryPropertyCategoryDto } from './dto/query-property-category.dto';

@Injectable()
export class PropertyCategoryService {
  constructor(private readonly db: PrismaService) {}

  async create(dto: CreatePropertyCategoryDto) {
    await this.ensureLanguage(dto.languageId);
    await this.ensureTitleFree(dto.languageId, dto.title);
    const item = await this.db.propertyCategory.create({ data: dto });
    return successRes(item, 201);
  }

  async findAll(query: QueryPropertyCategoryDto) {
    const where: Prisma.PropertyCategoryWhereInput = {
      languageId: query.languageId,
      ...(query.search && {
        title: { contains: query.search, mode: 'insensitive' },
      }),
    };
    const [items, total] = await this.db.$transaction([
      this.db.propertyCategory.findMany({
        where,
        orderBy: [{ languageId: 'asc' }, { position: 'asc' }, { id: 'asc' }],
        ...getPagination(query),
      }),
      this.db.propertyCategory.count({ where }),
    ]);
    return paginatedRes(items, total, query);
  }

  async findOne(id: number) {
    const item = await this.db.propertyCategory.findUnique({
      where: { id },
      include: { language: true },
    });
    if (!item) {
      throw new NotFoundException('Xususiyat kategoriyasi topilmadi');
    }
    return successRes(item);
  }

  async update(id: number, dto: UpdatePropertyCategoryDto) {
    const current = await this.getOrThrow(id);
    const languageId = dto.languageId ?? current.languageId;
    const title = dto.title ?? current.title;
    if (dto.languageId && dto.languageId !== current.languageId) {
      await this.ensureLanguage(dto.languageId);
    }
    if (languageId !== current.languageId || title !== current.title) {
      await this.ensureTitleFree(languageId, title, id);
    }
    const item = await this.db.propertyCategory.update({ where: { id }, data: dto });
    return successRes(item);
  }

  async remove(id: number) {
    await this.getOrThrow(id);
    // properties va pos_property_categories onDelete: Cascade orqali o'chadi
    await this.db.propertyCategory.delete({ where: { id } });
    return successRes({});
  }

  private async getOrThrow(id: number) {
    const item = await this.db.propertyCategory.findUnique({ where: { id } });
    if (!item) {
      throw new NotFoundException('Xususiyat kategoriyasi topilmadi');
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

  // title til ichida unique: @@unique([languageId, title])
  private async ensureTitleFree(
    languageId: number,
    title: string,
    exceptId?: number,
  ) {
    const exists = await this.db.propertyCategory.findFirst({
      where: { languageId, title, ...(exceptId && { NOT: { id: exceptId } }) },
      select: { id: true },
    });
    if (exists) {
      throw new ConflictException(
        `Bu tilda '${title}' nomli xususiyat kategoriyasi allaqachon mavjud`,
      );
    }
  }
}
