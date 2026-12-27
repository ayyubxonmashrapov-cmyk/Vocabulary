import {
  CanActivate,
  ExecutionContext,
  HttpException,
  HttpStatus,
  Injectable,
} from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { createHash } from 'node:crypto';
import type { Request, Response } from 'express';
import {
  IRateLimitRule,
  RATE_LIMIT_KEY,
} from '../interface/IRateLimitRule.interface';

interface IWindow {
  count: number;
  resetAt: number;
}

const SWEEP_INTERVAL_MS = 60 * 1000;

/**
 * `@RateLimit()` qoidalari bo'yicha so'rovlarni cheklaydi (fixed window).
 * Hisoblagichlar jarayon xotirasida: server qayta ishga tushsa nolga tushadi va
 * bir nechta instansiya o'rtasida bo'lishilmaydi.
 */
@Injectable()
export class RateLimitGuard implements CanActivate {
  private readonly windows = new Map<string, IWindow>();
  private nextSweepAt = 0;

  constructor(private readonly reflector: Reflector) {}

  canActivate(context: ExecutionContext): boolean {
    const rules = this.reflector.get<IRateLimitRule[] | undefined>(
      RATE_LIMIT_KEY,
      context.getHandler(),
    );
    if (!rules?.length) {
      return true;
    }
    const http = context.switchToHttp();
    const req = http.getRequest<Request>();
    const now = Date.now();
    this.sweep(now);

    const route = `${context.getClass().name}.${context.getHandler().name}`;
    let blockedUntil = 0;
    rules.forEach((rule, index) => {
      const key = `${route}:${index}:${this.subject(req, rule)}`;
      const resetAt = this.hit(key, rule, now);
      blockedUntil = Math.max(blockedUntil, resetAt ?? 0);
    });
    if (!blockedUntil) {
      return true;
    }

    const retryAfter = Math.ceil((blockedUntil - now) / 1000);
    http.getResponse<Response>().setHeader('Retry-After', retryAfter);
    throw new HttpException(
      {
        statusCode: HttpStatus.TOO_MANY_REQUESTS,
        message: `Juda ko'p urinish. ${Math.ceil(retryAfter / 60)} daqiqadan so'ng qayta urinib ko'ring`,
        error: 'Too Many Requests',
      },
      HttpStatus.TOO_MANY_REQUESTS,
    );
  }

  /** So'rovni hisoblaydi; limit oshgan bo'lsa oyna tugash vaqtini qaytaradi */
  private hit(
    key: string,
    rule: IRateLimitRule,
    now: number,
  ): number | undefined {
    const current = this.windows.get(key);
    if (!current || current.resetAt <= now) {
      this.windows.set(key, { count: 1, resetAt: now + rule.windowMs });
      return undefined;
    }
    current.count += 1;
    return current.count > rule.limit ? current.resetAt : undefined;
  }

  private subject(req: Request, rule: IRateLimitRule): string {
    const ip = req.ip ?? 'unknown';
    if (!rule.bodyField) {
      return ip;
    }
    // Guard ValidationPipe dan oldin ishlaydi: body hali tekshirilmagan.
    // Hash uzun qiymatlar xotirani to'ldirishining oldini oladi.
    const body = req.body as Record<string, unknown> | undefined;
    const raw = body?.[rule.bodyField];
    const value = typeof raw === 'string' ? raw.trim().toLowerCase() : '';
    return `${ip}:${createHash('sha256').update(value).digest('base64')}`;
  }

  /** Muddati o'tgan hisoblagichlarni vaqti-vaqti bilan tozalaydi */
  private sweep(now: number): void {
    if (now < this.nextSweepAt) {
      return;
    }
    this.nextSweepAt = now + SWEEP_INTERVAL_MS;
    for (const [key, window] of this.windows) {
      if (window.resetAt <= now) {
        this.windows.delete(key);
      }
    }
  }
}
