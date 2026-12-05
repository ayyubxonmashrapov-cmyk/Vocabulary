import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from '../../core/config';
import { Prisma } from '../../../generated/prisma/client';
import { Roles } from '../../common/enum';
import { successRes } from '../../common/helper/success-response';
import { getPagination, paginatedRes } from '../../common/helper/pagination';
import { CreateRoleDto } from './dto/create-role.dto';
import { UpdateRoleDto } from './dto/update-role.dto';
import { QueryRoleDto } from './dto/query-role.dto';

@Injectable()
export class RoleService {
  constructor(private readonly db: PrismaService) {}

  async create(dto: CreateRoleDto) {
    await this.ensureTitleFree(dto.title);
    const role = await this.db.role.create({ data: dto });
    return successRes(role, 201);
  }

  async findAll(query: QueryRoleDto) {
    const where: Prisma.RoleWhereInput = query.search
      ? { title: { contains: query.search, mode: 'insensitive' } }
      : {};
    const [items, total] = await this.db.$transaction([
      this.db.role.findMany({
        where,
        orderBy: { id: 'asc' },
        ...getPagination(query),
      }),
      this.db.role.count({ where }),
    ]);
    return paginatedRes(items, total, query);
  }

  async findOne(id: number) {
    const role = await this.db.role.findUnique({
      where: { id },
      include: {
        permissions: { select: { permission: true } },
        _count: { select: { users: true } },
      },
    });
    if (!role) {
      throw new NotFoundException('Rol topilmadi');
    }
    return successRes(role);
  }

  async update(id: number, dto: UpdateRoleDto) {
    const role = await this.getOrThrow(id);
    if (dto.title && dto.title !== role.title) {
      this.protectSuperadmin(role.title, "nomini o'zgartirib");
      await this.ensureTitleFree(dto.title, id);
    }
    const updated = await this.db.role.update({ where: { id }, data: dto });
    return successRes(updated);
  }

  async remove(id: number) {
    const role = await this.getOrThrow(id);
    this.protectSuperadmin(role.title, "o'chirib");
    // user_roles va role_permissions onDelete: Cascade orqali o'chadi
    await this.db.role.delete({ where: { id } });
    return successRes({});
  }

  private async getOrThrow(id: number) {
    const role = await this.db.role.findUnique({ where: { id } });
    if (!role) {
      throw new NotFoundException('Rol topilmadi');
    }
    return role;
  }

  private async ensureTitleFree(title: string, exceptId?: number) {
    const exists = await this.db.role.findFirst({
      where: { title, ...(exceptId && { NOT: { id: exceptId } }) },
      select: { id: true },
    });
    if (exists) {
      throw new ConflictException(`'${title}' nomli rol allaqachon mavjud`);
    }
  }

  // superadmin rolisiz tizimga hech kim kira olmay qoladi
  private protectSuperadmin(title: string, action: string) {
    if (title === Roles.SUPERADMIN) {
      throw new BadRequestException(`superadmin rolini ${action} bo'lmaydi`);
    }
  }
}
