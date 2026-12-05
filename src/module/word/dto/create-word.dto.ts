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

export class CreateWordDto {
  @ApiProperty({ type: Number, example: 1, description: "Lug'at id si" })
  @IsInt()
  @Min(1)
  dictionaryId!: number;

  @ApiProperty({
    type: Number,
    example: 1,
    description: "So'z turkumi id si (lug'atning manba tiliga tegishli bo'lishi kerak)",
  })
  @IsInt()
  @Min(1)
  partOfSpeechId!: number;

  @ApiProperty({ type: String, example: 'Book', maxLength: 128 })
  @Trim()
  @IsString()
  @IsNotEmpty()
  @MaxLength(128)
  value!: string;

  @ApiPropertyOptional({
    type: String,
    example: 'book',
    maxLength: 128,
    description: "Berilmasa value dan avtomatik (kichik harf) hosil qilinadi",
  })
  @IsOptional()
  @Trim()
  @IsString()
  @IsNotEmpty()
  @MaxLength(128)
  normalizedValue?: string;
}
