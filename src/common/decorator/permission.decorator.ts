import { SetMetadata } from '@nestjs/common';
import { IRequiredPermission } from '../interface/IRequiredPermission';
import { TPermission } from '../helper/permissions';

export const PERMISSION_KEY = 'permissions';

export const RequirePermission = (...permissions: TPermission[]) => {
  const required: IRequiredPermission[] = permissions.map(
    ({ resource, action }) => ({ resource, action }),
  );
  return SetMetadata(PERMISSION_KEY, required);
};
