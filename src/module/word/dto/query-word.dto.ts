import { ApiPropertyOptional } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { IsInt, IsOptional, Min } from 'class-validator';
import { SearchPaginationDto } from '../../../common/dto/pagination.dto';
import { CefrLevel } from '../../../common/enum';
import { CefrFilter } from '../../discovery/dto/cefr-filter';

export class QueryWordDto extends SearchPaginationDto {
  @ApiPropertyOptional({ type: Number, example: 1 })
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  dictionaryId?: number;

  @ApiPropertyOptional({ type: Number, example: 1 })
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  partOfSpeechId?: number;

  /** Kamida bitta ma'nosi shu CEFR darajalaridan birida bo'lgan so'zlar */
  @CefrFilter()
  cefr?: CefrLevel[];
}
