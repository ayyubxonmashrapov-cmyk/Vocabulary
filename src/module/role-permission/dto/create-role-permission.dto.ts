import { ApiProperty } from '@nestjs/swagger';
import { IsInt, Min } from 'class-validator';

export class CreateRolePermissionDto {
  @ApiProperty({ type: Number, example: 1, description: "Rol id si" })
  @IsInt()
  @Min(1)
  roleId!: number;

  @ApiProperty({ type: Number, example: 1, description: "Ruxsat id si" })
  @IsInt()
  @Min(1)
  permissionId!: number;
}
