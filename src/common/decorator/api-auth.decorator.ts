import { applyDecorators } from '@nestjs/common';
import {
  ApiCookieAuth,
  ApiForbiddenResponse,
  ApiUnauthorizedResponse,
} from '@nestjs/swagger';

// Himoyalangan controller lar uchun umumiy swagger javoblari
export const ApiAuth = () =>
  applyDecorators(
    ApiCookieAuth('accessToken'),
    ApiUnauthorizedResponse({ description: "Access token yaroqsiz yoki yo'q" }),
    ApiForbiddenResponse({
      description:
        'Ruxsat etilmagan foydalanuvchi yoki permission yo\'q (Permission denied: <resource>:<action>)',
    }),
  );
