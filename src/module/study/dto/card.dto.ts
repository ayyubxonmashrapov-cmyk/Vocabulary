import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { IsIn, IsInt, IsOptional, Max, Min } from 'class-validator';
import { SM2_GRADES, type Sm2Grade } from '../sm2';

export class CreateCardDto {
  @ApiProperty({ type: Number, example: 1, description: "Ma'no (meaning) id" })
  @Type(() => Number)
  @IsInt()
  @Min(1)
  meaningId: number;
}

export class SyncCardsDto {
  @ApiPropertyOptional({
    type: Number,
    example: 1,
    description:
      "Faqat shu ro'yxat; bo'lmasa foydalanuvchining barcha ro'yxatlari",
  })
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  listId?: number;
}

export class QueueQueryDto {
  @ApiPropertyOptional({ type: Number, example: 1 })
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  listId?: number;

  @ApiPropertyOptional({ type: Number, default: 20, minimum: 1, maximum: 50 })
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  @Max(50)
  limit: number = 20;

  @ApiPropertyOptional({
    type: Number,
    default: 10,
    minimum: 0,
    maximum: 100,
    description:
      'Kunlik yangi kartalar limiti (bugun boshlanganlari ayiriladi)',
  })
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(0)
  @Max(100)
  newLimit: number = 10;
}

export class ReviewCardDto {
  @ApiProperty({ enum: SM2_GRADES, example: 'good' })
  @IsIn(SM2_GRADES as Sm2Grade[], {
    message:
      "grade quyidagilardan biri bo'lishi kerak: again, hard, good, easy",
  })
  grade: Sm2Grade;
}
