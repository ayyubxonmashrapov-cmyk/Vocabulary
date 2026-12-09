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
import { CreatePropertyDto } from './dto/create-property.dto';
import { UpdatePropertyDto } from './dto/update-property.dto';
import { QueryPropertyDto } from './dto/query-property.dto';

@Injectable()
export class PropertyService {
  constructor(private readonly db: PrismaService) {}

  async create(dto: CreatePropertyDto) {
    await this.ensureCategory(dto.categoryId);
    await this.ensureValueFree(dto.categoryId, dto.value);
    const property = await this.db.property.create({ data: dto });
    return successRes(property, 201);
  }

  async findAll(query: QueryPropertyDto) {
    const where: Prisma.PropertyWhereInput = {
      categoryId: query.categoryId,
      ...(query.languageId !== undefined && {
        category: { languageId: query.languageId },
      }),
      ...(query.search && {
        value: { contains: query.search, mode: 'insensitive' },
      }),
    };
    const [items, total] = await this.db.$transaction([
      this.db.property.findMany({
        where,
        orderBy: [{ categoryId: 'asc' }, { position: 'asc' }, { id: 'asc' }],
        ...getPagination(query),
      }),
      this.db.property.count({ where }),
    ]);
    return paginatedRes(items, total, query);
  }

  async findOne(id: number) {
    const property = await this.db.property.findUnique({
      where: { id },
      include: { category: true },
    });
    if (!property) {
      throw new NotFoundException('Xususiyat topilmadi');
    }
    return successRes(property);
  }

  async update(id: number, dto: UpdatePropertyDto) {
    const current = await this.getOrThrow(id);
    const categoryId = dto.categoryId ?? current.categoryId;
    const value = dto.value ?? current.value;
    if (categoryId !== current.categoryId) {
      await this.ensureCategory(categoryId);
      const usages = await this.countUsages(id);
      if (usages) {
        throw new BadRequestException(
          `Xususiyat kategoriyasini o'zgartirib bo'lmaydi: u ${usages} ta ma'noda ishlatilgan`,
        );
      }
    }
    if (
      categoryId !== current.categoryId ||
      value.toLowerCase() !== current.value.toLowerCase()
    ) {
      await this.ensureValueFree(categoryId, value, id);
    }
    const property = await this.db.property.update({
      where: { id },
      data: dto,
    });
    return successRes(property);
  }

  async remove(id: number) {
    await this.getOrThrow(id);
    const usages = await this.countUsages(id);
    if (usages) {
      throw new ConflictException(
        `Xususiyatni o'chirib bo'lmaydi: u ${usages} ta ma'noda ishlatilgan`,
      );
    }
    await this.db.property.delete({ where: { id } });
    return successRes({});
  }

  private async getOrThrow(id: number) {
    const property = await this.db.property.findUnique({ where: { id } });
    if (!property) {
      throw new NotFoundException('Xususiyat topilmadi');
    }
    return property;
  }

  private countUsages(propertyId: number) {
    return this.db.meaningProperty.count({ where: { propertyId } });
  }

  private ensureCategory(categoryId: number) {
    return ensureExists(
      this.db.propertyCategory,
      { id: categoryId },
      `Xususiyat kategoriyasi topilmadi (categoryId=${categoryId})`,
    );
  }

  private async ensureValueFree(
    categoryId: number,
    value: string,
    exceptId?: number,
  ) {
    const exists = await this.db.property.findFirst({
      where: {
        categoryId,
        value: { equals: value, mode: 'insensitive' },
        ...(exceptId && { NOT: { id: exceptId } }),
      },
      select: { id: true },
    });
    if (exists) {
      throw new ConflictException(
        `Bu kategoriyada '${value}' xususiyati allaqachon mavjud`,
      );
    }
  }
}
