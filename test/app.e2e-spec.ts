import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication } from '@nestjs/common';
import request from 'supertest';
import { App } from 'supertest/types';

// AppModule connects to PostgreSQL on startup (PrismaService), so this suite
// needs a reachable DATABASE_URL. It is opt-in: run with `E2E=1 npm run test:e2e`.
// AppModule is imported lazily so the skipped suite does not load the app graph.
const describeWithDb = process.env.E2E === '1' ? describe : describe.skip;

describeWithDb('App (e2e)', () => {
  let app: INestApplication<App>;

  beforeAll(async () => {
    const { AppModule } = await import('../src/app.module.js');
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    app.setGlobalPrefix('/api/v1');
    await app.init();
  });

  afterAll(async () => {
    await app?.close();
  });

  it('boots and returns 404 for an unknown route', () => {
    return request(app.getHttpServer()).get('/api/v1/__unknown__').expect(404);
  });
});
