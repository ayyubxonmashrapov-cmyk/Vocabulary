import { ApiProperty } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { IsInt, Max, Min } from 'class-validator';

export class UpdateGoalDto {
  @ApiProperty({ type: Number, example: 20, minimum: 5, maximum: 500 })
  @Type(() => Number)
  @IsInt()
  @Min(5)
  @Max(500)
  dailyGoalXp: number;
}
