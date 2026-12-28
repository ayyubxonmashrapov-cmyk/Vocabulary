import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Transform, Type } from 'class-transformer';
import {
  ArrayMaxSize,
  ArrayUnique,
  IsArray,
  IsEnum,
  IsInt,
  IsOptional,
  IsString,
  Max,
  MaxLength,
  Min,
  ValidateNested,
} from 'class-validator';
import {
  CefrLevel,
  QuizMode,
  QuizSource,
} from '../../../../generated/prisma/client';

export const QUIZ_MIN_COUNT = 4;
export const QUIZ_MAX_COUNT = 20;

export class StartQuizDto {
  @ApiProperty({ enum: QuizMode, example: QuizMode.word_to_meaning })
  @IsEnum(QuizMode)
  mode: QuizMode;

  @ApiProperty({ enum: QuizSource, example: QuizSource.dictionary })
  @IsEnum(QuizSource)
  source: QuizSource;

  @ApiPropertyOptional({
    type: Number,
    description: "source=list bo'lsa ro'yxat id",
  })
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  sourceId?: number;

  @ApiPropertyOptional({
    type: Number,
    description: "source=dictionary bo'lsa majburiy",
  })
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  dictionaryId?: number;

  @ApiPropertyOptional({
    enum: CefrLevel,
    isArray: true,
    example: ['a1', 'a2'],
  })
  @IsOptional()
  @Transform(({ value }: { value: unknown }) =>
    typeof value === 'string' ? value.split(',').filter(Boolean) : value,
  )
  @IsArray()
  @ArrayUnique()
  @ArrayMaxSize(6)
  @IsEnum(CefrLevel, { each: true })
  cefr?: CefrLevel[];

  @ApiPropertyOptional({
    type: Number,
    default: 10,
    minimum: QUIZ_MIN_COUNT,
    maximum: QUIZ_MAX_COUNT,
  })
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(QUIZ_MIN_COUNT)
  @Max(QUIZ_MAX_COUNT)
  count: number = 10;
}

export class QuizAnswerDto {
  @ApiProperty({ type: Number, example: 0 })
  @Type(() => Number)
  @IsInt()
  @Min(0)
  @Max(QUIZ_MAX_COUNT - 1)
  index: number;

  @ApiPropertyOptional({ type: Number, minimum: 0, maximum: 3 })
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(0)
  @Max(3)
  optionId?: number;

  @ApiPropertyOptional({ type: String, maxLength: 128 })
  @IsOptional()
  @IsString()
  @MaxLength(128)
  text?: string;
}

export class SubmitQuizDto {
  @ApiProperty({ type: [QuizAnswerDto] })
  @IsArray()
  @ArrayMaxSize(QUIZ_MAX_COUNT)
  @ValidateNested({ each: true })
  @Type(() => QuizAnswerDto)
  answers: QuizAnswerDto[];

  @ApiPropertyOptional({ type: Number, description: 'Sarflangan vaqt (ms)' })
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(0)
  @Max(24 * 60 * 60 * 1000)
  durationMs?: number;
}
