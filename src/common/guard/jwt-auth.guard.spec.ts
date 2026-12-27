import {
  Controller,
  Get,
  INestApplication,
  UnauthorizedException,
  UseGuards,
} from '@nestjs/common';
import { Test } from '@nestjs/testing';
import cookieParser from 'cookie-parser';
import request from 'supertest';
import { App } from 'supertest/types';
import { IsGuest } from '../decorator/current-user.decorator';
import { Public } from '../decorator/public.decorator';
import { AuthGuard } from './jwt-auth.guard';

jest.mock('../../infrastructure/lib/Token', () => ({
  Token: {
    verifyToken: (token: string) =>
      token === 'good'
        ? Promise.resolve({ sub: 1, username: 'ali', roles: [] })
        : Promise.reject(new UnauthorizedException()),
  },
}));

@UseGuards(AuthGuard)
@Controller()
class TestController {
  @Public()
  @Get('public')
  open(@IsGuest() guest: boolean) {
    return { guest };
  }

  @Get('private')
  closed() {
    return {};
  }
}

describe('AuthGuard', () => {
  let app: INestApplication<App>;

  beforeAll(async () => {
    const module = await Test.createTestingModule({
      controllers: [TestController],
    }).compile();
    app = module.createNestApplication();
    app.use(cookieParser());
    await app.init();
  });

  afterAll(() => app.close());

  const get = (path: string, cookie = '') =>
    request(app.getHttpServer()).get(path).set('Cookie', cookie);

  it('lets a guest in only on @Public() endpoints', async () => {
    await get('/public').expect(200, { guest: true });
    await get('/private').expect(401);
  });

  it('recognises a signed-in user on @Public() endpoints', async () => {
    await get('/public', 'accessToken=good').expect(200, { guest: false });
    await get('/private', 'accessToken=good').expect(200);
  });

  it('treats a bad access token without a session as a guest', async () => {
    await get('/public', 'accessToken=bad').expect(200, { guest: true });
    await get('/private', 'accessToken=bad').expect(401);
  });

  it('answers 401 when the session can still be refreshed', async () => {
    await get('/public', 'refreshToken=r').expect(401);
    await get('/public', 'accessToken=bad; refreshToken=r').expect(401);
  });
});
