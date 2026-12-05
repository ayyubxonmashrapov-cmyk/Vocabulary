import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString, MaxLength } from 'class-validator';

export class SignInDto {
  @ApiProperty({
    type: String,
    example: 'superadmin',
  })
  @IsString()
  @IsNotEmpty()
  @MaxLength(64)
  username!: string;

  @ApiProperty({
    type: String,
    example: 'superadmin123',
  })
  @IsString()
  @IsNotEmpty()
  password!: string;
}
