import { NotFoundException } from '@nestjs/common';
import { Finder } from '../Types/TFinder';



// Bog'langan (foreign key) yozuv mavjudligini tekshiradi, bo'lmasa 404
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
