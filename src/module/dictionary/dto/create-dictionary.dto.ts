import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  IsBoolean,
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsString,
  MaxLength,
  Min,
} from 'class-validator';
import { Trim } from '../../../common/helper/transform';

export class CreateDictionaryDto {
  @ApiProperty({
    type: String,
    example: "Inglizcha-o'zbekcha lug'at",
    maxLength: 128,
  })
  @Trim()
  @IsString()
  @IsNotEmpty()
  @MaxLength(128)
  title!: string;

  @ApiPropertyOptional({ type: String, example: "Umumiy so'zlar lug'ati" })
  @IsOptional()
  @IsString()
  @MaxLength(1000)
  description?: string;

  @ApiProperty({ type: Number, example: 2, description: 'Manba til id si' })
  @IsInt()
  @Min(1)
  sourceLanguageId!: number;

  @ApiProperty({
    type: Number,
    example: 1,
    description:
      "Tarjima tili id si (bir tilli lug'atda manba til bilan bir xil)",
  })
  @IsInt()
  @Min(1)
  targetLanguageId!: number;

  @ApiPropertyOptional({ type: Boolean, example: false, default: false })
  @IsOptional()
  @IsBoolean()
  isActive?: boolean;
}
