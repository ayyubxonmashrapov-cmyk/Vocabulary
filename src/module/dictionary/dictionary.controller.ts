import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  Query,
  UseGuards,
} from '@nestjs/common';
import {
  ApiBadRequestResponse,
  ApiCreatedResponse,
  ApiNotFoundResponse,
  ApiOkResponse,
  ApiOperation,
  ApiTags,
} from '@nestjs/swagger';
import { AuthGuard } from '../../common/guard/jwt-auth.guard';
import { RolesGuard } from '../../common/guard/roles.guard';
import { PermissionGuard } from '../../common/guard/permission.guard';
import { RequirePermission } from '../../common/decorator/permission.decorator';
import { PERMISSIONS } from '../../common/helper/permissions';
import { ApiAuth } from '../../common/decorator/api-auth.decorator';
import { Public } from '../../common/decorator/public.decorator';
import { IsGuest } from '../../common/decorator/current-user.decorator';
import { DictionaryService } from './dictionary.service';
import { CreateDictionaryDto } from './dto/create-dictionary.dto';
import { UpdateDictionaryDto } from './dto/update-dictionary.dto';
import { QueryDictionaryDto } from './dto/query-dictionary.dto';

@ApiTags('Dictionaries')
@ApiAuth()
@UseGuards(AuthGuard, RolesGuard, PermissionGuard)
@Controller('dictionaries')
export class DictionaryController {
  constructor(private readonly dictionaryService: DictionaryService) {}

  @ApiOperation({ summary: "Lug'at yaratish (permission kerak)" })
  @ApiCreatedResponse({ description: "Lug'at yaratildi" })
  @ApiBadRequestResponse({ description: 'Validatsiya xatosi' })
  @ApiNotFoundResponse({ description: "Bog'langan yozuv topilmadi" })
  @RequirePermission(PERMISSIONS.DICTIONARIES.CREATE)
  @Post()
  create(@Body() dto: CreateDictionaryDto) {
    return this.dictionaryService.create(dto);
  }

  @ApiOperation({ summary: "Lug'at ro'yxati (pagination, qidiruv, filter)" })
  @ApiOkResponse({
    description: 'items va meta (total, page, limit, totalPages)',
  })
  @ApiBadRequestResponse({ description: "Query parametrlari noto'g'ri" })
  @Public()
  @Get()
  findAll(@Query() query: QueryDictionaryDto, @IsGuest() guest: boolean) {
    return this.dictionaryService.findAll(query, guest);
  }

  @ApiOperation({ summary: "Lug'atni id bo'yicha olish" })
  @ApiOkResponse({ description: "Lug'at ma'lumotlari" })
  @ApiNotFoundResponse({ description: "Lug'at topilmadi" })
  @Public()
  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number, @IsGuest() guest: boolean) {
    return this.dictionaryService.findOne(id, guest);
  }

  @ApiOperation({ summary: "Lug'atni tahrirlash (permission kerak)" })
  @ApiOkResponse({ description: "Lug'at yangilandi" })
  @ApiBadRequestResponse({ description: 'Validatsiya xatosi' })
  @ApiNotFoundResponse({
    description: "Lug'at yoki bog'langan yozuv topilmadi",
  })
  @RequirePermission(PERMISSIONS.DICTIONARIES.UPDATE)
  @Patch(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateDictionaryDto,
  ) {
    return this.dictionaryService.update(id, dto);
  }

  @ApiOperation({ summary: "Lug'atni o'chirish (permission kerak)" })
  @ApiOkResponse({ description: "Lug'at o'chirildi" })
  @ApiNotFoundResponse({ description: "Lug'at topilmadi" })
  @RequirePermission(PERMISSIONS.DICTIONARIES.DELETE)
  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.dictionaryService.remove(id);
  }
}
