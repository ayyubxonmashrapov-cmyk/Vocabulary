import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Transform } from 'class-transformer';
import {
  IsDateString,
  IsEnum,
  IsNotEmpty,
  IsOptional,
  IsString,
  Matches,
  MaxLength,
  MinLength,
} from 'class-validator';
import { Gender } from '../../../common/enum';
import { Trim } from '../../../common/helper/transform';

export class SignUpDto {
  @ApiProperty({
    type: String,
    example: 'ali_valiyev',
    minLength: 3,
    maxLength: 64,
    description:
      "Kichik harflarga o'tkaziladi; faqat a-z, 0-9, '_' va '.' ruxsat etiladi",
  })
  @Transform(({ value }: { value: unknown }) =>
    typeof value === 'string' ? value.trim().toLowerCase() : value,
  )
  @IsString()
  @MinLength(3)
  @MaxLength(64)
  @Matches(/^[a-z0-9_.]{3,64}$/, {
    message: "username faqat harf, raqam, '_' va '.' dan iborat bo'lishi kerak",
  })
  username!: string;

  @ApiProperty({
    type: String,
    example: 'Secret123',
    minLength: 8,
    maxLength: 64,
  })
  @IsString()
  @MinLength(8)
  @MaxLength(64)
  password!: string;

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

  @ApiProperty({ enum: Gender, example: Gender.male })
  @IsEnum(Gender)
  gender!: Gender;

  @ApiProperty({ type: String, format: 'date', example: '2000-01-31' })
  @IsDateString({ strict: true })
  birthDate!: string;

  @ApiPropertyOptional({
    type: String,
    example: '+998901234567',
    maxLength: 32,
  })
  @IsOptional()
  @Trim()
  @IsString()
  @MaxLength(32)
  @Matches(/^\+?[0-9]{9,15}$/, {
    message: "phoneNumber formati noto'g'ri (masalan: +998901234567)",
  })
  phoneNumber?: string;
}
