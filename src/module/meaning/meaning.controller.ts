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
import { MeaningService } from './meaning.service';
import { CreateMeaningDto } from './dto/create-meaning.dto';
import { UpdateMeaningDto } from './dto/update-meaning.dto';
import { QueryMeaningDto } from './dto/query-meaning.dto';

@ApiTags('Meanings')
@ApiAuth()
@UseGuards(AuthGuard, RolesGuard, PermissionGuard)
@Controller('meanings')
export class MeaningController {
  constructor(private readonly meaningService: MeaningService) {}

  @ApiOperation({ summary: "Ma'no yaratish (permission kerak)" })
  @ApiCreatedResponse({ description: "Ma'no yaratildi" })
  @ApiBadRequestResponse({ description: 'Validatsiya xatosi' })
  @ApiNotFoundResponse({ description: "Bog'langan yozuv topilmadi" })
  @RequirePermission(PERMISSIONS.MEANINGS.CREATE)
  @Post()
  create(@Body() dto: CreateMeaningDto) {
    return this.meaningService.create(dto);
  }

  @ApiOperation({ summary: "Ma'no ro'yxati (pagination, qidiruv, filter)" })
  @ApiOkResponse({
    description: 'items va meta (total, page, limit, totalPages)',
  })
  @ApiBadRequestResponse({ description: "Query parametrlari noto'g'ri" })
  @Get()
  findAll(@Query() query: QueryMeaningDto) {
    return this.meaningService.findAll(query);
  }

  @ApiOperation({ summary: "Ma'noni id bo'yicha olish" })
  @ApiOkResponse({ description: "Ma'no ma'lumotlari" })
  @ApiNotFoundResponse({ description: "Ma'no topilmadi" })
  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.meaningService.findOne(id);
  }

  @ApiOperation({ summary: "Ma'noni tahrirlash (permission kerak)" })
  @ApiOkResponse({ description: "Ma'no yangilandi" })
  @ApiBadRequestResponse({ description: 'Validatsiya xatosi' })
  @ApiNotFoundResponse({ description: "Ma'no yoki bog'langan yozuv topilmadi" })
  @RequirePermission(PERMISSIONS.MEANINGS.UPDATE)
  @Patch(':id')
  update(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdateMeaningDto) {
    return this.meaningService.update(id, dto);
  }

  @ApiOperation({ summary: "Ma'noni o'chirish (permission kerak)" })
  @ApiOkResponse({ description: "Ma'no o'chirildi" })
  @ApiNotFoundResponse({ description: "Ma'no topilmadi" })
  @RequirePermission(PERMISSIONS.MEANINGS.DELETE)
  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.meaningService.remove(id);
  }
}
