import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import {
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsString,
  Max,
  MaxLength,
  Min,
} from 'class-validator';
import { CefrLevel } from '../../../common/enum';
import { PaginationDto } from '../../../common/dto/pagination.dto';
import { CefrFilter } from './cefr-filter';

class SearchTextDto {
  @ApiProperty({ type: String, example: 'boo', minLength: 1, maxLength: 128 })
  @IsString()
  @IsNotEmpty({ message: "q bo'sh bo'lmasligi kerak" })
  @MaxLength(128)
  q!: string;

  @ApiPropertyOptional({
    type: Number,
    example: 1,
    description: "Berilmasa faqat faol lug'atlar",
  })
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  dictionaryId?: number;
}

export class SuggestQueryDto extends SearchTextDto {
  @ApiPropertyOptional({ type: Number, default: 8, minimum: 1, maximum: 20 })
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  @Max(20)
  limit: number = 8;
}

export class DidYouMeanQueryDto extends SearchTextDto {
  @ApiPropertyOptional({ type: Number, default: 5, minimum: 1, maximum: 10 })
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  @Max(10)
  limit: number = 5;
}

export class SearchMeaningsQueryDto extends PaginationDto {
  @ApiProperty({ type: String, example: 'kitob', minLength: 1, maxLength: 128 })
  @IsString()
  @IsNotEmpty({ message: "q bo'sh bo'lmasligi kerak" })
  @MaxLength(128)
  q!: string;

  @ApiPropertyOptional({
    type: Number,
    example: 1,
    description: "Berilmasa faqat faol lug'atlar",
  })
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

  @CefrFilter()
  cefr?: CefrLevel[];
}
