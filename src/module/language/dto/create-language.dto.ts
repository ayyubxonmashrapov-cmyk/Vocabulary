import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  IsBoolean,
  IsNotEmpty,
  IsOptional,
  IsString,
  Matches,
  MaxLength,
} from 'class-validator';
import { Trim } from '../../../common/helper/transform';

export class CreateLanguageDto {
  @ApiProperty({ type: String, example: 'Uzbek', maxLength: 64 })
  @Trim()
  @IsString()
  @IsNotEmpty()
  @MaxLength(64)
  title!: string;

  @ApiProperty({ type: String, example: "O'zbekcha", maxLength: 64 })
  @Trim()
  @IsString()
  @IsNotEmpty()
  @MaxLength(64)
  nativeTitle!: string;

  @ApiProperty({ type: String, example: 'uz', maxLength: 8 })
  @Trim()
  @IsString()
  @MaxLength(8)
  @Matches(/^[a-z]{2,3}(-[A-Za-z0-9]{2,4})?$/, {
    message: "shortCode formati noto'g'ri (masalan: uz, en, uz-Latn)",
  })
  shortCode!: string;

  @ApiPropertyOptional({ type: Boolean, example: false, default: false })
  @IsOptional()
  @IsBoolean()
  isRtl?: boolean;
}
