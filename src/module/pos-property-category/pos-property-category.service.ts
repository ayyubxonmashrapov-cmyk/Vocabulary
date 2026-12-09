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
import { CreatePosPropertyCategoryDto } from './dto/create-pos-property-category.dto';
import { QueryPosPropertyCategoryDto } from './dto/query-pos-property-category.dto';

const INCLUDE = {
  partOfSpeech: true,
  propertyCategory: true,
} satisfies Prisma.PartOfSpeechPropertyCategoryInclude;

@Injectable()
export class PosPropertyCategoryService {
  constructor(private readonly db: PrismaService) {}

  async create(dto: CreatePosPropertyCategoryDto) {
    await this.validateRelations(dto.partOfSpeechId, dto.propertyCategoryId);
    const exists = await this.db.partOfSpeechPropertyCategory.findUnique({
      where: {
        partOfSpeechId_propertyCategoryId: {
          partOfSpeechId: dto.partOfSpeechId,
          propertyCategoryId: dto.propertyCategoryId,
        },
      },
    });
    if (exists) {
      throw new ConflictException("Bu bog'lanish allaqachon mavjud");
    }
    const item = await this.db.partOfSpeechPropertyCategory.create({
      data: dto,
      include: INCLUDE,
    });
    return successRes(item, 201);
  }

  async findAll(query: QueryPosPropertyCategoryDto) {
    const where: Prisma.PartOfSpeechPropertyCategoryWhereInput = {
      partOfSpeechId: query.partOfSpeechId,
      propertyCategoryId: query.propertyCategoryId,
    };
    const [items, total] = await this.db.$transaction([
      this.db.partOfSpeechPropertyCategory.findMany({
        where,
        include: INCLUDE,
        orderBy: [{ partOfSpeechId: 'asc' }, { propertyCategoryId: 'asc' }],
        ...getPagination(query),
      }),
      this.db.partOfSpeechPropertyCategory.count({ where }),
    ]);
    return paginatedRes(items, total, query);
  }

  async findOne(partOfSpeechId: number, propertyCategoryId: number) {
    const item = await this.db.partOfSpeechPropertyCategory.findUnique({
      where: {
        partOfSpeechId_propertyCategoryId: {
          partOfSpeechId,
          propertyCategoryId,
        },
      },
      include: INCLUDE,
    });
    if (!item) {
      throw new NotFoundException("So'z turkumi kategoriyasi topilmadi");
    }
    return successRes(item);
  }

  async remove(partOfSpeechId: number, propertyCategoryId: number) {
    await this.getOrThrow(partOfSpeechId, propertyCategoryId);
    await this.db.partOfSpeechPropertyCategory.delete({
      where: {
        partOfSpeechId_propertyCategoryId: {
          partOfSpeechId,
          propertyCategoryId,
        },
      },
    });
    return successRes({});
  }

  private async getOrThrow(partOfSpeechId: number, propertyCategoryId: number) {
    const item = await this.db.partOfSpeechPropertyCategory.findUnique({
      where: {
        partOfSpeechId_propertyCategoryId: {
          partOfSpeechId,
          propertyCategoryId,
        },
      },
    });
    if (!item) {
      throw new NotFoundException("So'z turkumi kategoriyasi topilmadi");
    }
    return item;
  }

  private async validateRelations(
    partOfSpeechId: number,
    propertyCategoryId: number,
  ) {
    const [partOfSpeech, category] = await Promise.all([
      this.db.partOfSpeech.findUnique({
        where: { id: partOfSpeechId },
        select: { languageId: true },
      }),
      this.db.propertyCategory.findUnique({
        where: { id: propertyCategoryId },
        select: { languageId: true },
      }),
    ]);
    if (!partOfSpeech) {
      throw new NotFoundException(
        `So'z turkumi topilmadi (partOfSpeechId=${partOfSpeechId})`,
      );
    }
    if (!category) {
      throw new NotFoundException(
        `Xususiyat kategoriyasi topilmadi (propertyCategoryId=${propertyCategoryId})`,
      );
    }
    if (partOfSpeech.languageId !== category.languageId) {
      throw new BadRequestException(
        "So'z turkumi va xususiyat kategoriyasi turli tillarga tegishli",
      );
    }
  }
}
