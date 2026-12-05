import { ApiPropertyOptional } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { IsBoolean, IsInt, IsOptional, Min } from 'class-validator';
import { SearchPaginationDto } from '../../../common/dto/pagination.dto';
import { ToBoolean } from '../../../common/helper/transform';

// search: title bo'yicha
export class QueryDictionaryDto extends SearchPaginationDto {
  @ApiPropertyOptional({ type: Number, example: 2 })
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  sourceLanguageId?: number;

  @ApiPropertyOptional({ type: Number, example: 1 })
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  targetLanguageId?: number;

  @ApiPropertyOptional({ type: Boolean, example: true })
  @IsOptional()
  @ToBoolean()
  @IsBoolean()
  isActive?: boolean;
}
