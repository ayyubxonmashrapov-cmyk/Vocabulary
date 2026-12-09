import * as bcrypt from 'bcrypt';

const SALT_ROUNDS = 8;

export class Crypt {
  static hashData(data: string): Promise<string> {
    return bcrypt.hash(data, SALT_ROUNDS);
  }

  static compareData(data: string, hashed: string): Promise<boolean> {
    return bcrypt.compare(data, hashed);
  }
}
