import { PickType } from '@nestjs/swagger';
import { CreateUserPermissionDto } from './create-user-permission.dto';

// kalitlar (userId, permissionId) URL da, faqat isAllowed o'zgaradi
export class UpdateUserPermissionDto extends PickType(CreateUserPermissionDto, ['isAllowed'] as const) {}
