import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsNotEmpty, IsOptional, IsString, MaxLength } from 'class-validator';
import { Trim } from '../../../common/helper/transform';

export class CreateRoleDto {
  @ApiProperty({ type: String, example: 'editor', maxLength: 128 })
  @Trim()
  @IsString()
  @IsNotEmpty()
  @MaxLength(128)
  title!: string;

  @ApiPropertyOptional({ type: String, example: "Lug'atlarni tahrirlay oladi" })
  @IsOptional()
  @IsString()
  @MaxLength(1000)
  description?: string;
}
