import { applyDecorators, SetMetadata, UseGuards } from '@nestjs/common';
import { ApiTooManyRequestsResponse } from '@nestjs/swagger';
import { RateLimitGuard } from '../guard/rate-limit.guard';
import {
  IRateLimitRule,
  RATE_LIMIT_KEY,
} from '../interface/IRateLimitRule.interface';

/**
 * Endpointga urinishlar limitini qo'yadi. Bir nechta qoida berilsa,
 * so'rov hammasiga mos bo'lishi kerak, aks holda 429 qaytadi.
 */
export const RateLimit = (...rules: IRateLimitRule[]) =>
  applyDecorators(
    SetMetadata(RATE_LIMIT_KEY, rules),
    UseGuards(RateLimitGuard),
    ApiTooManyRequestsResponse({
      description:
        "Urinishlar soni limitdan oshdi (Retry-After header: necha soniyadan so'ng qayta urinish mumkin)",
    }),
  );
