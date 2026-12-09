import 'dotenv/config';
import { mkdirSync } from 'node:fs';
import { join } from 'node:path';
import { NestFactory } from '@nestjs/core';
import { NestExpressApplication } from '@nestjs/platform-express';
import { ValidationPipe } from '@nestjs/common';
import cookieParser from 'cookie-parser';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { AppModule } from './app.module';
import { env } from './core/config';
import { PrismaExceptionFilter } from './common/filter/prisma-exception.filter';
import { PrismaService } from './core/config/database/prisma.service';

export class App {
  static async Main() {
    const app = await NestFactory.create<NestExpressApplication>(AppModule);
    const port = env.PORT;
    const url = '/api/v1';

    // Uploaded files (e.g. avatars) are served from <cwd>/uploads at /uploads/*
    const uploadsDir = join(process.cwd(), 'uploads');
    mkdirSync(join(uploadsDir, 'avatars'), { recursive: true });
    app.useStaticAssets(uploadsDir, { prefix: '/uploads/' });

    app.enableCors({
      origin: env.CORS_ORIGINS,
      credentials: true,
    });

    app.useGlobalPipes(
      new ValidationPipe({
        transform: true,
        whitelist: true,
        forbidNonWhitelisted: true,
      }),
    );

    app.useGlobalFilters(new PrismaExceptionFilter());

    app.use(cookieParser());

    app.setGlobalPrefix(url);

    const config = new DocumentBuilder()
      .setTitle('Vocabulary API')
      .setDescription(
        "Dictionary (lug'at) API: dictionaries, languages, words, meanings, pronunciations, examples, users, roles and permissions.",
      )
      .setVersion('1.0')
      .addCookieAuth('accessToken')
      .build();
    const documentFactory = () => SwaggerModule.createDocument(app, config);
    SwaggerModule.setup('docs', app, documentFactory);

    const prisma = app.get(PrismaService);

    await app.listen(port, () => {
      console.log(`Server is running on port ${port}`);
      console.log(
        prisma.isDatabaseConnected
          ? 'Database is connected'
          : 'Database is disconnected',
      );
      console.log(
        prisma.isExistPermissions
          ? 'Permissions already exist'
          : 'Permissions created',
      );
      console.log(
        prisma.isExistSuperadmin
          ? 'Superadmin already exists'
          : 'Superadmin created',
      );
      console.log(`Swagger docs: http://localhost:${port}/docs`);
    });
  }
}
