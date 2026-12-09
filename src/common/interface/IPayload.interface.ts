export type TokenType = 'access' | 'refresh';

export interface IPayload {
  sub: number;
  username: string;
  roles: string[];
  /** Token turi: access tokenni refresh o'rnida ishlatishni oldini oladi */
  typ?: TokenType;
}

/** verifyToken natijasi: payload + standart JWT claimlari */
export type IVerifiedPayload = IPayload & {
  iat?: number;
  exp?: number;
  /** Faqat refresh tokenda: sessiya (refresh_tokens.id) */
  jti?: string;
};
