import { ApiProperty } from '@nestjs/swagger';
import { IsInt, IsNotEmpty, IsString, MaxLength, Min } from 'class-validator';
import { Trim } from '../../../common/helper/transform';

export class CreateWordDto {
  @ApiProperty({ type: Number, example: 1, description: "Lug'at id si" })
  @IsInt()
  @Min(1)
  dictionaryId!: number;

  @ApiProperty({
    type: Number,
    example: 1,
    description:
      "So'z turkumi id si (lug'atning manba tiliga tegishli bo'lishi kerak)",
  })
  @IsInt()
  @Min(1)
  partOfSpeechId!: number;

  @ApiProperty({
    type: String,
    example: 'Book',
    maxLength: 128,
    description:
      "So'z. normalizedValue server tomonida avtomatik hosil qilinadi (trim, kichik harf, ortiqcha bo'shliqlar olib tashlanadi). " +
      "Bitta lug'atda bir xil so'z turkumi bilan bir xil so'z ikki marta qo'shilmaydi",
  })
  @Trim()
  @IsString()
  @IsNotEmpty()
  @MaxLength(128)
  value!: string;
}
