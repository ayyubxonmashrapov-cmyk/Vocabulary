import { NotFoundException } from '@nestjs/common';
import { Finder } from '../Types/TFinder';

export async function ensureExists(
  model: Finder,
  where: object,
  message: string,
): Promise<void> {
  const found = await model.findUnique({ where });
  if (!found) {
    throw new NotFoundException(message);
  }
}
