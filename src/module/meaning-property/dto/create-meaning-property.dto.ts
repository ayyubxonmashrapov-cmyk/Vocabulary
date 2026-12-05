import { ApiProperty } from '@nestjs/swagger';
import { IsInt, Min } from 'class-validator';

export class CreateMeaningPropertyDto {
  @ApiProperty({ type: Number, example: 1, description: "Ma'no id si" })
  @IsInt()
  @Min(1)
  meaningId!: number;

  @ApiProperty({ type: Number, example: 1, description: "Xususiyat id si" })
  @IsInt()
  @Min(1)
  propertyId!: number;
}
