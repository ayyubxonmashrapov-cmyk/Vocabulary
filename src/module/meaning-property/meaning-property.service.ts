import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from '../../core/config';
import { Prisma } from '../../../generated/prisma/client';
import { successRes } from '../../common/helper/success-response';
import { getPagination, paginatedRes } from '../../common/helper/pagination';
import { CreateMeaningPropertyDto } from './dto/create-meaning-property.dto';
import { QueryMeaningPropertyDto } from './dto/query-meaning-property.dto';

const INCLUDE = { meaning: true, property: { include: { category: true } } } satisfies Prisma.MeaningPropertyInclude;

@Injectable()
export class MeaningPropertyService {
  constructor(private readonly db: PrismaService) {}

  async create(dto: CreateMeaningPropertyDto) {
    await this.validateRelations(dto.meaningId, dto.propertyId);
    const exists = await this.db.meaningProperty.findUnique({
      where: { meaningId_propertyId: { meaningId: dto.meaningId, propertyId: dto.propertyId } },
    });
    if (exists) {
      throw new ConflictException("Bu bog'lanish allaqachon mavjud");
    }
    const item = await this.db.meaningProperty.create({ data: dto, include: INCLUDE });
    return successRes(item, 201);
  }

  async findAll(query: QueryMeaningPropertyDto) {
    const where: Prisma.MeaningPropertyWhereInput = {
      meaningId: query.meaningId,
      propertyId: query.propertyId,
    };
    const [items, total] = await this.db.$transaction([
      this.db.meaningProperty.findMany({
        where,
        include: INCLUDE,
        orderBy: [{ meaningId: 'asc' }, { propertyId: 'asc' }],
        ...getPagination(query),
      }),
      this.db.meaningProperty.count({ where }),
    ]);
    return paginatedRes(items, total, query);
  }

  async findOne(meaningId: number, propertyId: number) {
    const item = await this.db.meaningProperty.findUnique({
      where: { meaningId_propertyId: { meaningId, propertyId } },
      include: INCLUDE,
    });
    if (!item) {
      throw new NotFoundException("Ma'no xususiyati topilmadi");
    }
    return successRes(item);
  }

  async remove(meaningId: number, propertyId: number) {
    await this.getOrThrow(meaningId, propertyId);
    await this.db.meaningProperty.delete({ where: { meaningId_propertyId: { meaningId, propertyId } } });
    return successRes({});
  }

  private async getOrThrow(meaningId: number, propertyId: number) {
    const item = await this.db.meaningProperty.findUnique({
      where: { meaningId_propertyId: { meaningId, propertyId } },
    });
    if (!item) {
      throw new NotFoundException("Ma'no xususiyati topilmadi");
    }
    return item;
  }

  private async validateRelations(meaningId: number, propertyId: number) {
    const [meaning, property] = await Promise.all([
      this.db.meaning.findUnique({
        where: { id: meaningId },
        select: { id: true },
      }),
      this.db.property.findUnique({
        where: { id: propertyId },
        select: {
          categoryId: true,
          category: { select: { isMutuallyExclusive: true, title: true } },
        },
      }),
    ]);
    if (!meaning) {
      throw new NotFoundException(`Ma'no topilmadi (meaningId=${meaningId})`);
    }
    if (!property) {
      throw new NotFoundException(`Xususiyat topilmadi (propertyId=${propertyId})`);
    }
    // isMutuallyExclusive kategoriyadan bitta ma'noga faqat bitta xususiyat
    if (property.category.isMutuallyExclusive) {
      const sibling = await this.db.meaningProperty.findFirst({
        where: {
          meaningId,
          property: { categoryId: property.categoryId },
        },
        select: { propertyId: true },
      });
      if (sibling) {
        throw new ConflictException(
          `'${property.category.title}' kategoriyasidan bu ma'noga allaqachon xususiyat biriktirilgan (propertyId=${sibling.propertyId})`,
        );
      }
    }
  }
}
