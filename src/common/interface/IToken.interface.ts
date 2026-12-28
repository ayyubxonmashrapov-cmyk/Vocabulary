export interface IToken {
  accessToken: string;
  refreshToken: string;
  /** Refresh tokenning `jti` claimi — refresh_tokens jadvalidagi sessiya id si */
  refreshJti: string;
  /** Refresh token amal qilish muddati (JWT `exp` bilan bir xil) */
  refreshExpiresAt: Date;
}
