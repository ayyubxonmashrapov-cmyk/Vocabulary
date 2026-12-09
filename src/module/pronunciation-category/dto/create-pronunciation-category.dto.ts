import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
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

export class CreatePronunciationCategoryDto {
  @ApiProperty({ type: Number, example: 1, description: 'Til id si' })
  @IsInt()
  @Min(1)
  languageId!: number;

  @ApiProperty({ type: String, example: 'British', maxLength: 128 })
  @Trim()
  @IsString()
  @IsNotEmpty()
  @MaxLength(128)
  title!: string;

  @ApiPropertyOptional({ type: String, example: 'Izoh' })
  @IsOptional()
  @IsString()
  @MaxLength(5000)
  description?: string;

  @ApiPropertyOptional({ type: Number, example: 1, default: 1, minimum: 1 })
  @IsOptional()
  @IsInt()
  @Min(1)
  @Max(10000)
  position?: number;
}
