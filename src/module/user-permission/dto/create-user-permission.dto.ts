import { ApiProperty } from '@nestjs/swagger';
import { IsBoolean, IsInt, Min } from 'class-validator';

export class CreateUserPermissionDto {
  @ApiProperty({ type: Number, example: 1, description: "Foydalanuvchi id si" })
  @IsInt()
  @Min(1)
  userId!: number;

  @ApiProperty({ type: Number, example: 1, description: "Ruxsat id si" })
  @IsInt()
  @Min(1)
  permissionId!: number;

  @ApiProperty({
    type: Boolean,
    example: true,
    description: 'true - ruxsat berilgan, false - taqiqlangan',
  })
  @IsBoolean()
  isAllowed!: boolean;
}
