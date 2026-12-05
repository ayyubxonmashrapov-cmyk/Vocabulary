import { Transform } from 'class-transformer';

// query string dagi 'true' / 'false' ni boolean ga o'giradi
export const ToBoolean = () =>
  Transform(({ value }) => {
    if (value === 'true' || value === true) return true;
    if (value === 'false' || value === false) return false;
    return value;
  });

// " Salom " -> "Salom"
export const Trim = () =>
  Transform(({ value }) => (typeof value === 'string' ? value.trim() : value));
