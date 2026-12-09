import { ApiPropertyOptional } from '@nestjs/swagger';
import {
  IsInt,
  IsOptional,
  IsString,
  Max,
  MaxLength,
  Min,
} from 'class-validator';
import { Trim } from '../../../common/helper/transform';

/** `null` maydonni tozalaydi (note, meaningId). Tur o'zgartirilmaydi: o'chirib, qayta yarating. */
export class UpdateWordRelationDto {
  @ApiPropertyOptional({ type: String, nullable: true, maxLength: 256 })
  @IsOptional()
  @Trim()
  @IsString()
  @MaxLength(256)
  note?: string | null;

  @ApiPropertyOptional({ type: Number, minimum: 1 })
  @IsOptional()
  @IsInt()
  @Min(1)
  @Max(10000)
  position?: number;

  @ApiPropertyOptional({
    type: Number,
    nullable: true,
    description: "Bog'lanish egasi (wordId) so'zining ma'nosi",
  })
  @IsOptional()
  @IsInt()
  @Min(1)
  meaningId?: number | null;
}
