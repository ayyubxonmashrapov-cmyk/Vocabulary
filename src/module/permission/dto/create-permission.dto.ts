import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  IsNotEmpty,
  IsOptional,
  IsString,
  Matches,
  MaxLength,
} from 'class-validator';
import { Trim } from '../../../common/helper/transform';

export class CreatePermissionDto {
  @ApiProperty({ type: String, example: 'words', maxLength: 32 })
  @Trim()
  @IsString()
  @IsNotEmpty()
  @MaxLength(32)
  @Matches(/^[a-z0-9_-]+$/, {
    message:
      "resource faqat kichik harf, raqam, '_' va '-' dan iborat bo'lishi kerak",
  })
  resource!: string;

  @ApiProperty({ type: String, example: 'create', maxLength: 32 })
  @Trim()
  @IsString()
  @IsNotEmpty()
  @MaxLength(32)
  @Matches(/^[a-z0-9_-]+$/, {
    message:
      "action faqat kichik harf, raqam, '_' va '-' dan iborat bo'lishi kerak",
  })
  action!: string;

  @ApiPropertyOptional({ type: String, example: "Yangi so'z qo'shish" })
  @IsOptional()
  @IsString()
  @MaxLength(1000)
  description?: string;
}
