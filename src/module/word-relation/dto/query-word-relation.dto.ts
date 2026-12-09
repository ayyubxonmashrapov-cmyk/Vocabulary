import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { IsBoolean, IsInt, IsOptional, Min } from 'class-validator';
import { ToBoolean } from '../../../common/helper/transform';

export class QueryWordRelationDto {
  @ApiProperty({ type: Number, example: 1 })
  @Type(() => Number)
  @IsInt()
  @Min(1)
  wordId!: number;
}

export class DeleteWordRelationQueryDto {
  @ApiPropertyOptional({
    type: Boolean,
    default: true,
    description:
      "Simmetrik turlarda (synonym/antonym/related) teskari qatorni ham o'chirish",
  })
  @IsOptional()
  @ToBoolean()
  @IsBoolean()
  pair: boolean = true;
}
