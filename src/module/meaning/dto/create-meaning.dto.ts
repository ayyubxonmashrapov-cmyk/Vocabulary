import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  IsEnum,
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsString,
  Max,
  MaxLength,
  Min,
} from 'class-validator';
import { CefrLevel } from '../../../common/enum';
import { Trim } from '../../../common/helper/transform';

export class CreateMeaningDto {
  @ApiProperty({ type: Number, example: 1, description: "So'z id si" })
  @IsInt()
  @Min(1)
  wordId!: number;

  @ApiPropertyOptional({ type: String, example: 'kitob', maxLength: 128 })
  @IsOptional()
  @Trim()
  @IsString()
  @MaxLength(128)
  shortValue?: string;

  @ApiProperty({
    type: String,
    example: 'Bosma yoki yozma sahifalardan iborat asar',
  })
  @Trim()
  @IsString()
  @IsNotEmpty()
  @MaxLength(2000)
  value!: string;

  @ApiPropertyOptional({
    type: String,
    example: 'bosma yoki yozma sahifalardan iborat asar',
  })
  @IsOptional()
  @IsString()
  @MaxLength(2000)
  normalizedValue?: string;

  @ApiPropertyOptional({
    type: String,
    example: "Ko'pincha ko'plikda ishlatiladi",
  })
  @IsOptional()
  @IsString()
  @MaxLength(5000)
  notes?: string;

  @ApiPropertyOptional({ enum: CefrLevel, example: CefrLevel.a1 })
  @IsOptional()
  @IsEnum(CefrLevel)
  cefrLevel?: CefrLevel;

  @ApiPropertyOptional({ type: Number, example: 1, default: 1, minimum: 1 })
  @IsOptional()
  @IsInt()
  @Min(1)
  @Max(10000)
  position?: number;
}
