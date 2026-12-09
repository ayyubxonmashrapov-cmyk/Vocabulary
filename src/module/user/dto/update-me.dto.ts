import { PartialType, PickType } from '@nestjs/swagger';
import { CreateUserDto } from './create-user.dto';

/** O'z profilini tahrirlash: password, roleIds va profileImage bu yerda o'zgartirilmaydi */
export class UpdateMeDto extends PartialType(
  PickType(CreateUserDto, [
    'username',
    'firstName',
    'lastName',
    'gender',
    'birthDate',
    'phoneNumber',
  ] as const),
) {}
