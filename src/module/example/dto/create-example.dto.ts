import { ApiProperty } from '@nestjs/swagger';
import {
  IsInt,
  IsNotEmpty,
  IsString,
  MaxLength,
  Min,
} from 'class-validator';
import { Trim } from '../../../common/helper/transform';

export class CreateExampleDto {
  @ApiProperty({ type: Number, example: 1, description: "Ma'no id si" })
  @IsInt()
  @Min(1)
  meaningId!: number;

  @ApiProperty({ type: String, example: 'I am reading a book.' })
  @Trim()
  @IsString()
  @IsNotEmpty()
  @MaxLength(5000)
  value!: string;

  @ApiProperty({ type: String, example: "Men kitob o'qiyapman." })
  @Trim()
  @IsString()
  @IsNotEmpty()
  @MaxLength(2000)
  usage!: string;
}
