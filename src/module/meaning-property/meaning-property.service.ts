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
import { CreateMeaningPropertyDto } from './dto/create-meaning-property.dto';
import { QueryMeaningPropertyDto } from './dto/query-meaning-property.dto';

const INCLUDE = {
  meaning: true,
  property: { include: { category: true } },
} satisfies Prisma.MeaningPropertyInclude;

@Injectable()
export class MeaningPropertyService {
  constructor(private readonly db: PrismaService) {}

  /**
   * Tekshiruvlar va yozish bitta Serializable tranzaksiyada bajariladi: parallel
   * so'rovlar bir xil mutually-exclusive kategoriyadan ikkita xususiyat
   * qo'sha olmaydi (biri serialization xatosi bilan 409 oladi).
   */
  async create(dto: CreateMeaningPropertyDto) {
    try {
      const item = await this.db.$transaction(
        async (tx) => {
          await this.validateRelations(tx, dto.meaningId, dto.propertyId);
          return tx.meaningProperty.create({ data: dto, include: INCLUDE });
        },
        { isolationLevel: Prisma.TransactionIsolationLevel.Serializable },
      );
      return successRes(item, 201);
    } catch (e) {
      if (
        e instanceof Prisma.PrismaClientKnownRequestError &&
        e.code === 'P2034'
      ) {
        throw new ConflictException(
          "Bu ma'noga parallel ravishda xususiyat qo'shilmoqda, qayta urinib ko'ring",
        );
      }
      throw e;
    }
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
    await this.db.meaningProperty.delete({
      where: { meaningId_propertyId: { meaningId, propertyId } },
    });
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

  private async validateRelations(
    tx: Prisma.TransactionClient,
    meaningId: number,
    propertyId: number,
  ) {
    const meaning = await tx.meaning.findUnique({
      where: { id: meaningId },
      select: { word: { select: { partOfSpeechId: true } } },
    });
    const property = await tx.property.findUnique({
      where: { id: propertyId },
      select: {
        categoryId: true,
        category: { select: { isMutuallyExclusive: true, title: true } },
      },
    });
    if (!meaning) {
      throw new NotFoundException(`Ma'no topilmadi (meaningId=${meaningId})`);
    }
    if (!property) {
      throw new NotFoundException(
        `Xususiyat topilmadi (propertyId=${propertyId})`,
      );
    }

    // Kategoriya so'zning turkumiga bog'langan bo'lishi kerak (bu bir xil tilni ham kafolatlaydi)
    const link = await tx.partOfSpeechPropertyCategory.findUnique({
      where: {
        partOfSpeechId_propertyCategoryId: {
          partOfSpeechId: meaning.word.partOfSpeechId,
          propertyCategoryId: property.categoryId,
        },
      },
    });
    if (!link) {
      throw new BadRequestException(
        `'${property.category.title}' kategoriyasi bu so'zning turkumiga (partOfSpeechId=${meaning.word.partOfSpeechId}) biriktirilmagan`,
      );
    }

    const exists = await tx.meaningProperty.findUnique({
      where: { meaningId_propertyId: { meaningId, propertyId } },
    });
    if (exists) {
      throw new ConflictException("Bu bog'lanish allaqachon mavjud");
    }

    if (property.category.isMutuallyExclusive) {
      const sibling = await tx.meaningProperty.findFirst({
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
