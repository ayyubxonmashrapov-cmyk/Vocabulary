import { applyDecorators } from '@nestjs/common';
import { ApiPropertyOptional } from '@nestjs/swagger';
import { Transform, TransformFnParams } from 'class-transformer';
import { ArrayMaxSize, IsArray, IsEnum, IsOptional } from 'class-validator';
import { CefrLevel } from '../../../common/enum';

/** `cefr=a1&cefr=b2` yoki `cefr=a1,b2` → ['a1', 'b2'] (kichik harf, takrorlarsiz) */
export function toCefrArray(value: unknown): unknown {
  if (value === undefined || value === null || value === '') return undefined;
  const list: unknown[] = Array.isArray(value) ? value : [value];
  const parts = list
    .flatMap((v): unknown[] => (typeof v === 'string' ? v.split(',') : [v]))
    .map((v) => (typeof v === 'string' ? v.trim().toLowerCase() : v))
    .filter((v) => v !== '');
  return parts.length ? [...new Set(parts)] : undefined;
}

/** Query DTO uchun CEFR filtri (`cefr?: CefrLevel[]`) */
export function CefrFilter() {
  return applyDecorators(
    ApiPropertyOptional({
      enum: CefrLevel,
      isArray: true,
      description:
        'CEFR darajalari: takrorlangan (cefr=a1&cefr=b1) yoki vergul bilan (cefr=a1,b1)',
      example: ['a1', 'b1'],
    }),
    IsOptional(),
    Transform(({ value }: TransformFnParams) => toCefrArray(value)),
    IsArray(),
    ArrayMaxSize(6),
    IsEnum(CefrLevel, {
      each: true,
      message: "cefr qiymatlari faqat a1, a2, b1, b2, c1, c2 bo'lishi mumkin",
    }),
  );
}
