import { ApiProperty } from '@nestjs/swagger';
import { Transform } from 'class-transformer';
import { IsNotEmpty, IsString, MaxLength } from 'class-validator';

export class SignInDto {
  @ApiProperty({
    type: String,
    example: 'superadmin',
    description: 'Katta-kichik harf farqlanmaydi',
  })
  @Transform(({ value }: { value: unknown }) =>
    typeof value === 'string' ? value.trim().toLowerCase() : value,
  )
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
