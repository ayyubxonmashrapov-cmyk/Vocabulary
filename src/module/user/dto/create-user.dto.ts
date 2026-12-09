import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  ArrayUnique,
  IsArray,
  IsDateString,
  IsEnum,
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsString,
  Matches,
  MaxLength,
  Min,
  MinLength,
} from 'class-validator';
import { Transform } from 'class-transformer';
import { Gender } from '../../../common/enum';
import { Trim } from '../../../common/helper/transform';

/** username: trim + kichik harfga o'tkazish (case-insensitive unikal bo'lishi uchun) */
export const NormalizeUsername = () =>
  Transform(({ value }: { value: unknown }) =>
    typeof value === 'string' ? value.trim().toLowerCase() : value,
  );

export class CreateUserDto {
  @ApiProperty({
    type: String,
    example: 'ali_valiyev',
    maxLength: 64,
    description: "Kichik harfga o'tkaziladi",
  })
  @NormalizeUsername()
  @IsString()
  @MinLength(3)
  @MaxLength(64)
  @Matches(/^[a-z0-9_.]+$/, {
    message: "username faqat harf, raqam, '_' va '.' dan iborat bo'lishi kerak",
  })
  username!: string;

  @ApiProperty({ type: String, example: 'Ali', maxLength: 32 })
  @Trim()
  @IsString()
  @IsNotEmpty()
  @MaxLength(32)
  firstName!: string;

  @ApiProperty({ type: String, example: 'Valiyev', maxLength: 32 })
  @Trim()
  @IsString()
  @IsNotEmpty()
  @MaxLength(32)
  lastName!: string;

  @ApiPropertyOptional({
    type: String,
    example: 'https://cdn.example.com/avatars/ali.png',
    maxLength: 256,
  })
  @IsOptional()
  @IsString()
  @MaxLength(256)
  profileImage?: string;

  @ApiProperty({ enum: Gender, example: Gender.male })
  @IsEnum(Gender)
  gender!: Gender;

  @ApiProperty({ type: String, format: 'date', example: '2000-01-31' })
  @IsDateString({ strict: true })
  birthDate!: string;

  @ApiProperty({
    type: String,
    example: 'Secret123',
    minLength: 6,
    maxLength: 64,
  })
  @IsString()
  @MinLength(6)
  @MaxLength(64)
  password!: string;

  @ApiPropertyOptional({
    type: String,
    example: '+998901234567',
    maxLength: 32,
  })
  @IsOptional()
  @IsString()
  @MaxLength(32)
  @Matches(/^\+?[0-9]{9,15}$/, {
    message: "phoneNumber formati noto'g'ri (masalan: +998901234567)",
  })
  phoneNumber?: string;

  @ApiPropertyOptional({
    type: [Number],
    example: [2],
    description:
      "Foydalanuvchiga biriktiriladigan rol id lari (update da to'liq almashtiriladi)",
  })
  @IsOptional()
  @IsArray()
  @ArrayUnique()
  @IsInt({ each: true })
  @Min(1, { each: true })
  roleIds?: number[];
}
