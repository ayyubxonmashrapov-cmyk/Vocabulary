import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString, MaxLength, MinLength } from 'class-validator';

export class ChangePasswordDto {
  @ApiProperty({ type: String, example: 'Secret123', maxLength: 64 })
  @IsString()
  @IsNotEmpty()
  @MaxLength(64)
  oldPassword!: string;

  @ApiProperty({
    type: String,
    example: 'NewSecret123',
    minLength: 8,
    maxLength: 64,
    description: 'Eski paroldan farq qilishi kerak',
  })
  @IsString()
  @MinLength(8)
  @MaxLength(64)
  newPassword!: string;
}
