import { PickType } from '@nestjs/swagger';
import { CreateUserPermissionDto } from './create-user-permission.dto';

export class UpdateUserPermissionDto extends PickType(CreateUserPermissionDto, [
  'isAllowed',
] as const) {}
