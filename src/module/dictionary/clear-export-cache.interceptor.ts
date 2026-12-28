import {
  CallHandler,
  ExecutionContext,
  Injectable,
  NestInterceptor,
} from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import type { Request } from 'express';
import { tap } from 'rxjs';
import { PERMISSION_KEY } from '../../common/decorator/permission.decorator';
import { DictionaryExportService } from './dictionary-export.service';

/**
 * Lug'at mazmuni ko'p joyda tahrirlanadi (so'z, ma'no, misol, talaffuz, xususiyat, aloqa …).
 * Ularning hammasi `@RequirePermission()` ostidagi yozish endpointlari, shuning uchun
 * har bir servisni bog'lash o'rniga shu yerda eksport keshi tozalanadi.
 */
@Injectable()
export class ClearExportCacheInterceptor implements NestInterceptor {
  constructor(
    private readonly reflector: Reflector,
    private readonly exports: DictionaryExportService,
  ) {}

  intercept(context: ExecutionContext, next: CallHandler) {
    const { method } = context.switchToHttp().getRequest<Request>();
    const guarded = this.reflector.getAllAndOverride<unknown>(PERMISSION_KEY, [
      context.getHandler(),
      context.getClass(),
    ]);
    if (method === 'GET' || !guarded) {
      return next.handle();
    }
    return next.handle().pipe(tap(() => this.exports.clear()));
  }
}
