import { ApiPropertyOptional } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { IsEnum, IsInt, IsOptional, Min } from 'class-validator';
import { SearchPaginationDto } from '../../../common/dto/pagination.dto';
import { CefrLevel } from '../../../common/enum';

// search: value, shortValue bo'yicha
export class QueryMeaningDto extends SearchPaginationDto {
  @ApiPropertyOptional({ type: Number, example: 1 })
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  wordId?: number;

  @ApiPropertyOptional({ enum: CefrLevel, example: CefrLevel.b1 })
  @IsOptional()
  @IsEnum(CefrLevel)
  cefrLevel?: CefrLevel;
}
