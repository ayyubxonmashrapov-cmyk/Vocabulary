import { SetMetadata } from '@nestjs/common';

export const PUBLIC_KEY = 'public';

/**
 * Endpoint hisobsiz (mehmon) ham ishlaydi. Tizimga kirgan bo'lsa `req.user` odatdagidek to'ldiriladi.
 * Mehmonga nofaol lug'atlar ko'rsatilmasligi uchun servisga `@IsGuest()` qiymatini uzating.
 */
export const Public = () => SetMetadata(PUBLIC_KEY, true);
