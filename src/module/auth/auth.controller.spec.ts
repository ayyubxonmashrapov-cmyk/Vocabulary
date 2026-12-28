import { INestApplication } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import request from 'supertest';
import { App } from 'supertest/types';
import { AuthController } from './auth.controller';
import { AuthService } from './auth.service';

jest.mock('./auth.service', () => ({ AuthService: class {} }));
jest.mock('../../common/guard/jwt-auth.guard', () => ({
  AuthGuard: class {
    canActivate = () => true;
  },
}));

describe('AuthController rate limit', () => {
  let app: INestApplication<App>;
  const service = {
    signIn: jest.fn(() => ({ ok: true })),
    signUp: jest.fn(() => ({ ok: true })),
  };

  const signIn = (username: string) =>
    request(app.getHttpServer())
      .post('/auth/signin')
      .send({ username, password: 'x' });

  beforeEach(async () => {
    jest.clearAllMocks();
    const module = await Test.createTestingModule({
      controllers: [AuthController],
      providers: [{ provide: AuthService, useValue: service }],
    }).compile();
    app = module.createNestApplication();
    await app.listen(0);
  });

  afterEach(async () => {
    jest.restoreAllMocks();
    await app.close();
  });

  it('blocks the 11th sign-in attempt for one username, ignoring case', async () => {
    for (let i = 0; i < 10; i++) {
      await signIn(i % 2 ? 'ali' : ' ALI ').expect(201);
    }
    const res = await signIn('ali').expect(429);
    expect(Number(res.headers['retry-after'])).toBeGreaterThan(0);
    expect((res.body as { message: string }).message).toContain(
      "Juda ko'p urinish",
    );
    expect(service.signIn).toHaveBeenCalledTimes(10);

    // Boshqa foydalanuvchi shu IP dan kira oladi
    await signIn('vali').expect(201);
  });

  it('allows attempts again once the window has passed', async () => {
    for (let i = 0; i < 10; i++) await signIn('ali').expect(201);
    await signIn('ali').expect(429);
    const later = Date.now() + 15 * 60 * 1000 + 1000;
    jest.spyOn(Date, 'now').mockReturnValue(later);
    await signIn('ali').expect(201);
  });

  it('blocks trying many usernames from one IP', async () => {
    for (let i = 0; i < 100; i++) await signIn(`user${i}`).expect(201);
    await signIn('another').expect(429);
  });

  it('limits sign-ups per IP separately from sign-ins', async () => {
    const signUp = () =>
      request(app.getHttpServer())
        .post('/auth/signup')
        .send({ username: 'a', password: 'x', firstName: 'A', lastName: 'B' });
    for (let i = 0; i < 30; i++) await signUp();
    await signUp().expect(429);
    await signIn('ali').expect(201);
  });
});
