import { Module } from '@nestjs/common';
import { APP_INTERCEPTOR } from '@nestjs/core';
import { ClearExportCacheInterceptor } from './clear-export-cache.interceptor';
import { DictionaryExportService } from './dictionary-export.service';
import { DictionaryController } from './dictionary.controller';
import { DictionaryService } from './dictionary.service';

@Module({
  controllers: [DictionaryController],
  providers: [
    DictionaryService,
    DictionaryExportService,
    { provide: APP_INTERCEPTOR, useClass: ClearExportCacheInterceptor },
  ],
})
export class DictionaryModule {}
