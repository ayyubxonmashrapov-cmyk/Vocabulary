import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Transform } from 'class-transformer';
import {
  ArrayMaxSize,
  ArrayMinSize,
  IsArray,
  IsBoolean,
  IsInt,
  IsOptional,
  Min,
} from 'class-validator';

export const MAX_STATUS_IDS = 100;

/** `1,2,3` yoki takrorlangan `meaningIds=1&meaningIds=2` → number[] (takrorlar olib tashlanadi). */
export function parseIdList(value: unknown): unknown {
  if (value === undefined || value === null || value === '') return value;
  const parts = (Array.isArray(value) ? value : [value])
    .flatMap((v) => String(v).split(','))
    .map((s) => s.trim())
    .filter((s) => s !== '');
  const nums = parts.map((s) => (/^\d+$/.test(s) ? Number(s) : NaN));
  return [...new Set(nums)];
}

export class SavedStatusQueryDto {
  @ApiProperty({
    type: String,
    example: '1,2,3',
    description: `Ma'no id lari, vergul bilan (ko'pi bilan ${MAX_STATUS_IDS} ta)`,
  })
  @Transform(({ value }) => parseIdList(value))
  @IsArray({
    message: "meaningIds — vergul bilan ajratilgan id lar bo'lishi kerak",
  })
  @ArrayMinSize(1)
  @ArrayMaxSize(MAX_STATUS_IDS)
  @IsInt({
    each: true,
    message: "meaningIds faqat butun sonlardan iborat bo'lishi kerak",
  })
  @Min(1, { each: true })
  meaningIds!: number[];
}

export class ToggleSavedDto {
  @ApiProperty({ type: Number, example: 1, description: "Ma'no id si" })
  @IsInt()
  @Min(1)
  meaningId!: number;

  @ApiPropertyOptional({
    type: Boolean,
    description:
      "Berilsa — aniq holatga o'rnatadi (true: saqlash, false: olib tashlash). Berilmasa — teskarisiga almashtiradi",
  })
  @IsOptional()
  @IsBoolean()
  saved?: boolean;
}
