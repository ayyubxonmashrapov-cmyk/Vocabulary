import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsString,
  MaxLength,
  Min,
} from 'class-validator';
import { Trim } from '../../../common/helper/transform';

export class CreatePronunciationDto {
  @ApiProperty({ type: Number, example: 1, description: "So'z id si" })
  @IsInt()
  @Min(1)
  wordId!: number;

  @ApiProperty({
    type: Number,
    example: 1,
    description:
      "Talaffuz kategoriyasi id si (so'z tiliga tegishli bo'lishi kerak)",
  })
  @IsInt()
  @Min(1)
  categoryId!: number;

  @ApiProperty({ type: String, example: '/bʊk/', maxLength: 128 })
  @Trim()
  @IsString()
  @IsNotEmpty()
  @MaxLength(128)
  value!: string;

  @ApiPropertyOptional({
    type: String,
    example: 'https://cdn.example.com/audio/book-uk.mp3',
    maxLength: 256,
  })
  @IsOptional()
  @IsString()
  @MaxLength(256)
  audio?: string;
}
