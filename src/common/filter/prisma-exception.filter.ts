import {
  ArgumentsHost,
  Catch,
  ExceptionFilter,
  HttpException,
  HttpStatus,
  Logger,
} from '@nestjs/common';
import type { Request, Response } from 'express';
import { Prisma } from '../../../generated/prisma/client';
import { IErrorBody } from '../interface/IErrorBody';



/**
 * Global exception filter:
 *  - HttpException -> o'z holicha
 *  - Prisma xatolari -> mos HTTP status (xavfsizlik to'ri)
 *  - Noma'lum xatolar -> 500 (ichki tafsilotlar foydalanuvchiga chiqmaydi)
 */
@Catch()
export class PrismaExceptionFilter implements ExceptionFilter {
  private readonly logger = new Logger(PrismaExceptionFilter.name);

  catch(exception: unknown, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const res = ctx.getResponse<Response>();
    const req = ctx.getRequest<Request>();

    const body = this.toBody(exception, req);
    if (body.statusCode >= 500) {
      this.logger.error(
        `${req.method} ${req.url}`,
        exception instanceof Error ? exception.stack : String(exception),
      );
    }
    res.status(body.statusCode).json(body);
  }

  private toBody(exception: unknown, req: Request): IErrorBody {
    if (exception instanceof HttpException) {
      const status = exception.getStatus();
      const response = exception.getResponse();
      if (typeof response === 'string') {
        return { statusCode: status, message: response, error: exception.name };
      }
      return { statusCode: status, ...(response as object) } as IErrorBody;
    }

    if (exception instanceof Prisma.PrismaClientKnownRequestError) {
      return this.fromKnownError(exception, req);
    }

    if (exception instanceof Prisma.PrismaClientValidationError) {
      return {
        statusCode: HttpStatus.BAD_REQUEST,
        message: "So'rov ma'lumotlari noto'g'ri",
        error: 'Bad Request',
      };
    }

    return {
      statusCode: HttpStatus.INTERNAL_SERVER_ERROR,
      message: 'Serverda kutilmagan xatolik yuz berdi',
      error: 'Internal Server Error',
    };
  }

  private fromKnownError(
    e: Prisma.PrismaClientKnownRequestError,
    req: Request,
  ): IErrorBody {
    const target = this.target(e);
    switch (e.code) {
      case 'P2002':
        return {
          statusCode: HttpStatus.CONFLICT,
          message: target
            ? `Bu qiymat allaqachon mavjud: ${target}`
            : 'Bunday yozuv allaqachon mavjud',
          error: 'Conflict',
        };
      case 'P2025':
      case 'P2001':
        return {
          statusCode: HttpStatus.NOT_FOUND,
          message: "So'ralgan yozuv topilmadi",
          error: 'Not Found',
        };
      case 'P2003':
        // DELETE: boshqa yozuvlar unga bog'langan; aks holda: bog'langan yozuv yo'q
        return req.method === 'DELETE'
          ? {
              statusCode: HttpStatus.CONFLICT,
              message:
                "Yozuvni o'chirib bo'lmaydi: unga boshqa yozuvlar bog'langan",
              error: 'Conflict',
            }
          : {
              statusCode: HttpStatus.BAD_REQUEST,
              message: "Bog'langan yozuv (foreign key) topilmadi",
              error: 'Bad Request',
            };
      case 'P2000':
        return {
          statusCode: HttpStatus.BAD_REQUEST,
          message: target
            ? `Qiymat juda uzun: ${target}`
            : 'Qiymat ruxsat etilgan uzunlikdan oshib ketdi',
          error: 'Bad Request',
        };
      case 'P2011':
      case 'P2012':
      case 'P2014':
        return {
          statusCode: HttpStatus.BAD_REQUEST,
          message: "Majburiy maydon yoki bog'lanish noto'g'ri",
          error: 'Bad Request',
        };
      default:
        this.logger.error(`Prisma ${e.code}: ${e.message}`);
        return {
          statusCode: HttpStatus.INTERNAL_SERVER_ERROR,
          message: 'Serverda kutilmagan xatolik yuz berdi',
          error: 'Internal Server Error',
        };
    }
  }

  private target(e: Prisma.PrismaClientKnownRequestError): string | undefined {
    const meta = e.meta as Record<string, unknown> | undefined;
    const target = meta?.target ?? meta?.column_name ?? meta?.field_name;
    if (Array.isArray(target)) return target.join(', ');
    return typeof target === 'string' ? target : undefined;
  }
}
