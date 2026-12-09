import { Transform, TransformFnParams } from 'class-transformer';

type TransformParams = Omit<TransformFnParams, 'value'> & { value: unknown };

export const ToBoolean = () =>
  Transform(({ value }: TransformParams): unknown => {
    if (value === 'true' || value === true) return true;
    if (value === 'false' || value === false) return false;
    return value;
  });

export const Trim = () =>
  Transform(({ value }: TransformParams): unknown =>
    typeof value === 'string' ? value.trim() : value,
  );
