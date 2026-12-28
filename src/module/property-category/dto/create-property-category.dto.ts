import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  IsBoolean,
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsString,
  Max,
  MaxLength,
  Min,
} from 'class-validator';
import { Trim } from '../../../common/helper/transform';

export class CreatePropertyCategoryDto {
  @ApiProperty({ type: Number, example: 1, description: 'Til id si' })
  @IsInt()
  @Min(1)
  languageId!: number;

  @ApiProperty({ type: String, example: 'Number', maxLength: 64 })
  @Trim()
  @IsString()
  @IsNotEmpty()
  @MaxLength(64)
  title!: string;

  @ApiPropertyOptional({
    type: Boolean,
    example: true,
    default: false,
    description:
      "true bo'lsa, bitta ma'noga shu kategoriyadan faqat bitta xususiyat biriktiriladi",
  })
  @IsOptional()
  @IsBoolean()
  isMutuallyExclusive?: boolean;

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
