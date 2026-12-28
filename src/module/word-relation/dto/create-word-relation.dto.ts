import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  IsBoolean,
  IsEnum,
  IsInt,
  IsOptional,
  IsString,
  Max,
  MaxLength,
  Min,
} from 'class-validator';
import { WordRelationType } from '../../../../generated/prisma/client';
import { Trim } from '../../../common/helper/transform';

export class CreateWordRelationDto {
  @ApiProperty({ type: Number, example: 1, description: "Asosiy so'z id si" })
  @IsInt()
  @Min(1)
  wordId!: number;

  @ApiProperty({
    type: Number,
    example: 2,
    description: "Bog'lanadigan so'z id si",
  })
  @IsInt()
  @Min(1)
  relatedWordId!: number;

  @ApiProperty({ enum: WordRelationType, example: WordRelationType.synonym })
  @IsEnum(WordRelationType)
  type!: WordRelationType;

  @ApiPropertyOptional({
    type: Number,
    nullable: true,
    example: 10,
    description: "wordId so'zining ma'nosi (ixtiyoriy)",
  })
  @IsOptional()
  @IsInt()
  @Min(1)
  meaningId?: number | null;

  @ApiPropertyOptional({
    type: String,
    nullable: true,
    maxLength: 256,
    example: "Rasmiy uslubda ko'proq ishlatiladi",
  })
  @IsOptional()
  @Trim()
  @IsString()
  @MaxLength(256)
  note?: string | null;

  @ApiPropertyOptional({
    type: Number,
    minimum: 1,
    description: "Berilmasa, shu tur ichida oxirgi o'rin",
  })
  @IsOptional()
  @IsInt()
  @Min(1)
  @Max(10000)
  position?: number;

  @ApiPropertyOptional({
    type: Boolean,
    description:
      'synonym/antonym/related uchun default true (B→A qatori ham yaratiladi). idiom/phrasal_verb uchun doim false',
  })
  @IsOptional()
  @IsBoolean()
  symmetric?: boolean;
}
