import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../core/config';
import { Prisma } from '../../../generated/prisma/client';
import { successRes } from '../../common/helper/success-response';
import { getPagination, paginatedRes } from '../../common/helper/pagination';
import { ensureExists } from '../../common/helper/ensure-exists';
import { CreateExampleDto } from './dto/create-example.dto';
import { UpdateExampleDto } from './dto/update-example.dto';
import { QueryExampleDto } from './dto/query-example.dto';

@Injectable()
export class ExampleService {
  constructor(private readonly db: PrismaService) {}

  async create(dto: CreateExampleDto) {
    await this.ensureMeaning(dto.meaningId);
    const example = await this.db.example.create({ data: dto });
    return successRes(example, 201);
  }

  async findAll(query: QueryExampleDto) {
    const where: Prisma.ExampleWhereInput = {
      meaningId: query.meaningId,
      ...(query.search && {
        OR: [
          { value: { contains: query.search, mode: 'insensitive' } },
          { usage: { contains: query.search, mode: 'insensitive' } },
        ],
      }),
    };
    const [items, total] = await this.db.$transaction([
      this.db.example.findMany({
        where,
        orderBy: { id: 'asc' },
        ...getPagination(query),
      }),
      this.db.example.count({ where }),
    ]);
    return paginatedRes(items, total, query);
  }

  async findOne(id: number) {
    return successRes(await this.getOrThrow(id));
  }

  async update(id: number, dto: UpdateExampleDto) {
    const current = await this.getOrThrow(id);
    if (dto.meaningId && dto.meaningId !== current.meaningId) {
      await this.ensureMeaning(dto.meaningId);
    }
    const example = await this.db.example.update({ where: { id }, data: dto });
    return successRes(example);
  }

  async remove(id: number) {
    await this.getOrThrow(id);
    await this.db.example.delete({ where: { id } });
    return successRes({});
  }

  private async getOrThrow(id: number) {
    const example = await this.db.example.findUnique({ where: { id } });
    if (!example) {
      throw new NotFoundException('Misol topilmadi');
    }
    return example;
  }

  private ensureMeaning(meaningId: number) {
    return ensureExists(
      this.db.meaning,
      { id: meaningId },
      `Ma'no topilmadi (meaningId=${meaningId})`,
    );
  }
}
