import {
  BadRequestException,
  Controller,
  Get,
  INestApplication,
  Post,
} from '@nestjs/common';
import { APP_INTERCEPTOR } from '@nestjs/core';
import { Test } from '@nestjs/testing';
import request from 'supertest';
import { App } from 'supertest/types';
import { RequirePermission } from '../../common/decorator/permission.decorator';
import { PERMISSIONS } from '../../common/helper/permissions';
import { ClearExportCacheInterceptor } from './clear-export-cache.interceptor';
import { DictionaryExportService } from './dictionary-export.service';

jest.mock('../../core/config', () => ({ PrismaService: class {} }));

@Controller()
class TestController {
  @RequirePermission(PERMISSIONS.WORDS.CREATE)
  @Post('word')
  edit() {
    return {};
  }

  @RequirePermission(PERMISSIONS.WORDS.CREATE)
  @Post('invalid')
  invalid() {
    throw new BadRequestException();
  }

  @RequirePermission(PERMISSIONS.USERS.READ)
  @Get('users')
  read() {
    return {};
  }

  @Post('history')
  personal() {
    return {};
  }
}

describe('ClearExportCacheInterceptor', () => {
  let app: INestApplication<App>;
  const clear = jest.fn();

  beforeAll(async () => {
    const module = await Test.createTestingModule({
      controllers: [TestController],
      providers: [
        { provide: DictionaryExportService, useValue: { clear } },
        { provide: APP_INTERCEPTOR, useClass: ClearExportCacheInterceptor },
      ],
    }).compile();
    app = module.createNestApplication();
    await app.init();
  });
  beforeEach(() => clear.mockClear());
  afterAll(() => app.close());

  it('mazmun tahrirlanganda keshni tozalaydi', async () => {
    await request(app.getHttpServer()).post('/word').expect(201);
    expect(clear).toHaveBeenCalledTimes(1);
  });

  it("o'qish, shaxsiy yozuv va xatoda tozalamaydi", async () => {
    await request(app.getHttpServer()).get('/users').expect(200);
    await request(app.getHttpServer()).post('/history').expect(201);
    await request(app.getHttpServer()).post('/invalid').expect(400);
    expect(clear).not.toHaveBeenCalled();
  });
});
