import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  IsInt,
  IsOptional,
  IsString,
  MaxLength,
  Min,
  ValidateIf,
} from 'class-validator';
import { Trim } from '../../../common/helper/transform';

export class AddWordListItemDto {
  @ApiProperty({ type: Number, example: 1, description: "Ma'no id si" })
  @IsInt()
  @Min(1)
  meaningId!: number;

  @ApiPropertyOptional({
    type: String,
    nullable: true,
    maxLength: 256,
    description:
      "Shaxsiy izoh. Element allaqachon bo'lsa va note berilsa — izoh yangilanadi",
  })
  @Trim()
  @IsOptional()
  @ValidateIf((_, v) => v !== null)
  @IsString()
  @MaxLength(256)
  note?: string | null;
}
