import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { IsInt, IsOptional, Matches, Max, Min } from 'class-validator';

const DAY_PATTERN = /^\d{4}-\d{2}-\d{2}$/;

export class WordOfTheDayQueryDto {
  @ApiPropertyOptional({
    type: String,
    example: '2026-12-09',
    description: 'YYYY-MM-DD (default: bugun, Asia/Tashkent)',
  })
  @IsOptional()
  @Matches(DAY_PATTERN, { message: "date YYYY-MM-DD formatida bo'lishi kerak" })
  date?: string;
}

export class WordOfTheDayHistoryQueryDto {
  @ApiPropertyOptional({ type: Number, default: 30, minimum: 1, maximum: 100 })
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  @Max(100)
  limit: number = 30;
}

export class SetWordOfTheDayDto {
  @ApiProperty({ type: Number, example: 1, description: "So'z id si" })
  @IsInt()
  @Min(1)
  wordId!: number;
}
