import { ApiProperty } from '@nestjs/swagger';
import { IsInt, Min } from 'class-validator';

export class CreatePosPropertyCategoryDto {
  @ApiProperty({ type: Number, example: 1, description: "So'z turkumi id si" })
  @IsInt()
  @Min(1)
  partOfSpeechId!: number;

  @ApiProperty({
    type: Number,
    example: 1,
    description: 'Xususiyat kategoriyasi id si',
  })
  @IsInt()
  @Min(1)
  propertyCategoryId!: number;
}
