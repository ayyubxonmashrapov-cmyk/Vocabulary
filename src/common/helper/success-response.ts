import { ISuccess } from '../interface/ISuccess.interface';

export function successRes(data: object, statusCode: number = 200): ISuccess {
  return {
    statusCode,
    data,
  };
}
