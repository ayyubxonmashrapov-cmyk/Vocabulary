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

/** body-parser / multer kabi kutubxonalar xatolari uchun o'zbekcha xabarlar */
const CLIENT_ERROR_MESSAGES: Partial<Record<number, string>> = {
  [HttpStatus.BAD_REQUEST]: "So'rov formati noto'g'ri",
  [HttpStatus.PAYLOAD_TOO_LARGE]: "So'rov yoki fayl hajmi juda katta",
  [HttpStatus.UNSUPPORTED_MEDIA_TYPE]:
    "So'rov turi (Content-Type) qo'llab-quvvatlanmaydi",
};

const MULTER_MESSAGES: Partial<Record<string, string>> = {
  LIMIT_FILE_SIZE: 'Fayl hajmi juda katta',
  LIMIT_FILE_COUNT: "Fayllar soni ruxsat etilganidan ko'p",
  LIMIT_UNEXPECTED_FILE: 'Kutilmagan fayl maydoni',
  LIMIT_PART_COUNT: "So'rov qismlari soni juda ko'p",
  LIMIT_FIELD_KEY: 'Maydon nomi juda uzun',
  LIMIT_FIELD_VALUE: 'Maydon qiymati juda uzun',
  LIMIT_FIELD_COUNT: "Maydonlar soni juda ko'p",
};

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
      return { statusCode: status, ...response } as IErrorBody;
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

    const clientError = this.fromClientError(exception);
    if (clientError) {
      return clientError;
    }

    return {
      statusCode: HttpStatus.INTERNAL_SERVER_ERROR,
      message: 'Serverda kutilmagan xatolik yuz berdi',
      error: 'Internal Server Error',
    };
  }

  /**
   * HttpException bo'lmagan, lekin 4xx `status`/`statusCode` olib yuradigan xatolar
   * (body-parser SyntaxError 400, PayloadTooLarge 413, multer xatolari).
   */
  private fromClientError(exception: unknown): IErrorBody | undefined {
    if (typeof exception !== 'object' || exception === null) {
      return undefined;
    }
    const e = exception as {
      status?: unknown;
      statusCode?: unknown;
      code?: unknown;
      name?: unknown;
    };

    if (e.name === 'MulterError') {
      const code = typeof e.code === 'string' ? e.code : '';
      const statusCode =
        code === 'LIMIT_FILE_SIZE'
          ? HttpStatus.PAYLOAD_TOO_LARGE
          : HttpStatus.BAD_REQUEST;
      return {
        statusCode,
        message: MULTER_MESSAGES[code] ?? 'Fayl yuklashda xatolik',
        error:
          statusCode === HttpStatus.PAYLOAD_TOO_LARGE
            ? 'Payload Too Large'
            : 'Bad Request',
      };
    }

    const raw = typeof e.status === 'number' ? e.status : e.statusCode;
    if (
      typeof raw !== 'number' ||
      !Number.isInteger(raw) ||
      raw < 400 ||
      raw > 499
    ) {
      return undefined;
    }
    return {
      statusCode: raw,
      message: CLIENT_ERROR_MESSAGES[raw] ?? "So'rovni qayta ishlab bo'lmadi",
      error: this.reasonPhrase(raw),
    };
  }

  private reasonPhrase(status: number): string {
    const name = HttpStatus[status] as string | undefined;
    if (!name) return 'Client Error';
    return name
      .toLowerCase()
      .split('_')
      .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
      .join(' ');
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
    const meta = e.meta;
    const target = meta?.target ?? meta?.column_name ?? meta?.field_name;
    if (Array.isArray(target)) return target.join(', ');
    return typeof target === 'string' ? target : undefined;
  }
}
