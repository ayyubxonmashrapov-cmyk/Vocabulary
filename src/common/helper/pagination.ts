import { PaginationDto } from '../dto/pagination.dto';
import { successRes } from './success-response';

export function getPagination({ page, limit }: PaginationDto) {
  return { skip: (page - 1) * limit, take: limit };
}

export function paginatedRes(
  items: object[],
  total: number,
  { page, limit }: PaginationDto,
) {
  return successRes({
    items,
    meta: { total, page, limit, totalPages: Math.ceil(total / limit) },
  });
}
