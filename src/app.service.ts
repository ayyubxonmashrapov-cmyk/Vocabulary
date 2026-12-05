import 'dotenv/config';
import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import cookieParser from 'cookie-parser';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { AppModule } from './app.module';
import { env } from './core/config';
import { PrismaExceptionFilter } from './common/filter/prisma-exception.filter';
import { PrismaService } from './core/config/database/prisma.service';

export class App {

    static async Main() {
        const app = await NestFactory.create(AppModule);
        const port = env.PORT;
        const url = '/api/v1'


        app.useGlobalPipes(
            new ValidationPipe({
                transform: true,
                whitelist: true,
                forbidNonWhitelisted: true,
            }),
        );

        app.useGlobalFilters(new PrismaExceptionFilter());

        app.use(cookieParser());

        app.setGlobalPrefix(url)

        const config = new DocumentBuilder()
            .setTitle('UZ Chess API')
            .setVersion('1.0')
            .addCookieAuth('accessToken')
            .build();
        const documentFactory = () => SwaggerModule.createDocument(app, config);
        SwaggerModule.setup('docs', app, documentFactory);

        // app.listen avval app.init() ni (onModuleInit: connect + seed) kutadi,
        // keyin serverni ochadi; callback ishlaganda flaglar allaqachon o'rnatilgan.
        const prisma = app.get(PrismaService);

        await app.listen(port, () => {
            console.log(`Server is running on port ${port}`);
            console.log(prisma.isDatabaseConnected ? 'Database is connected' : 'Database is disconnected');
            console.log(prisma.isExistPermissions ? 'Permissions already exist' : 'Permissions created');
            console.log(prisma.isExistSuperadmin ? 'Superadmin already exists' : 'Superadmin created');
            console.log(`Swagger docs: http://localhost:${port}/docs`);
        });
    }
}
