import { ApiPropertyOptional } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { IsInt, IsOptional, Min } from 'class-validator';
import { SearchPaginationDto } from '../../../common/dto/pagination.dto';

// search: value, usage bo'yicha
export class QueryExampleDto extends SearchPaginationDto {
  @ApiPropertyOptional({ type: Number, example: 1 })
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  meaningId?: number;
}
