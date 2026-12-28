import { ApiPropertyOptional } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { IsInt, IsOptional, Min } from 'class-validator';
import { SearchPaginationDto } from '../../../common/dto/pagination.dto';

export class QueryPropertyDto extends SearchPaginationDto {
  @ApiPropertyOptional({ type: Number, example: 1 })
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  categoryId?: number;

  @ApiPropertyOptional({
    type: Number,
    example: 1,
    description: "Kategoriya tili bo'yicha filter (category.languageId)",
  })
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  languageId?: number;
}
