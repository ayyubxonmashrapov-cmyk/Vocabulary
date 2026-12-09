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
import { Trim } from '../../../common/helper/transform';

export class HistoryLimitQueryDto {
  @ApiPropertyOptional({ type: Number, default: 10, minimum: 1, maximum: 50 })
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  @Max(50)
  limit: number = 10;
}

export class RecordViewDto {
  @ApiProperty({
    type: Number,
    example: 1,
    description: "Ko'rilgan so'z id si",
  })
  @IsInt()
  @Min(1)
  wordId!: number;
}

export class RecordSearchDto {
  @ApiProperty({ type: String, example: 'kitob', minLength: 1, maxLength: 128 })
  @Trim()
  @IsString()
  @IsNotEmpty({ message: "query bo'sh bo'lmasligi kerak" })
  @MaxLength(128)
  query!: string;

  @ApiPropertyOptional({ type: Number, example: 1 })
  @IsOptional()
  @IsInt()
  @Min(1)
  dictionaryId?: number;

  @ApiPropertyOptional({ type: Number, example: 3, minimum: 0 })
  @IsOptional()
  @IsInt()
  @Min(0)
  resultCount?: number;
}
