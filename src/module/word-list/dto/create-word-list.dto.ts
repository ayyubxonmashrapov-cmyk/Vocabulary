import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  IsBoolean,
  IsNotEmpty,
  IsOptional,
  IsString,
  MaxLength,
  ValidateIf,
} from 'class-validator';
import { Trim } from '../../../common/helper/transform';

export class CreateWordListDto {
  @ApiProperty({ type: String, example: "IELTS so'zlari", maxLength: 128 })
  @Trim()
  @IsString()
  @IsNotEmpty({ message: "Ro'yxat nomi bo'sh bo'lmasligi kerak" })
  @MaxLength(128)
  title!: string;

  @ApiPropertyOptional({
    type: String,
    nullable: true,
    maxLength: 512,
    example: "Imtihonga tayyorgarlik uchun so'zlar",
  })
  @Trim()
  @IsOptional()
  @ValidateIf((_, v) => v !== null)
  @IsString()
  @MaxLength(512)
  description?: string | null;

  @ApiPropertyOptional({
    type: Boolean,
    default: false,
    description:
      "true bo'lsa ro'yxatni havola orqali boshqa foydalanuvchilar ko'ra oladi (faqat o'qish)",
  })
  @IsOptional()
  @IsBoolean()
  isPublic?: boolean;
}
