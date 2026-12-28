export const RATE_LIMIT_KEY = 'rate-limit';

export interface IRateLimitRule {
  /** `windowMs` ichida ruxsat etilgan so'rovlar soni */
  limit: number;
  windowMs: number;
  /** Berilsa, limit IP + body dagi shu maydon bo'yicha hisoblanadi, aks holda faqat IP bo'yicha */
  bodyField?: string;
}
