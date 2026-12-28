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
import { PronunciationService } from './pronunciation.service';
import { CreatePronunciationDto } from './dto/create-pronunciation.dto';
import { UpdatePronunciationDto } from './dto/update-pronunciation.dto';
import { QueryPronunciationDto } from './dto/query-pronunciation.dto';

@ApiTags('Pronunciations')
@ApiAuth()
@UseGuards(AuthGuard, RolesGuard, PermissionGuard)
@Controller('pronunciations')
export class PronunciationController {
  constructor(private readonly pronunciationService: PronunciationService) {}

  @ApiOperation({ summary: 'Talaffuz yaratish (permission kerak)' })
  @ApiCreatedResponse({ description: 'Talaffuz yaratildi' })
  @ApiBadRequestResponse({ description: 'Validatsiya xatosi' })
  @ApiNotFoundResponse({ description: "Bog'langan yozuv topilmadi" })
  @RequirePermission(PERMISSIONS.PRONUNCIATIONS.CREATE)
  @Post()
  create(@Body() dto: CreatePronunciationDto) {
    return this.pronunciationService.create(dto);
  }

  @ApiOperation({ summary: "Talaffuz ro'yxati (pagination, qidiruv, filter)" })
  @ApiOkResponse({
    description: 'items va meta (total, page, limit, totalPages)',
  })
  @ApiBadRequestResponse({ description: "Query parametrlari noto'g'ri" })
  @Get()
  findAll(@Query() query: QueryPronunciationDto) {
    return this.pronunciationService.findAll(query);
  }

  @ApiOperation({ summary: "Talaffuzni id bo'yicha olish" })
  @ApiOkResponse({ description: "Talaffuz ma'lumotlari" })
  @ApiNotFoundResponse({ description: 'Talaffuz topilmadi' })
  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.pronunciationService.findOne(id);
  }

  @ApiOperation({ summary: 'Talaffuzni tahrirlash (permission kerak)' })
  @ApiOkResponse({ description: 'Talaffuz yangilandi' })
  @ApiBadRequestResponse({ description: 'Validatsiya xatosi' })
  @ApiNotFoundResponse({
    description: "Talaffuz yoki bog'langan yozuv topilmadi",
  })
  @RequirePermission(PERMISSIONS.PRONUNCIATIONS.UPDATE)
  @Patch(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdatePronunciationDto,
  ) {
    return this.pronunciationService.update(id, dto);
  }

  @ApiOperation({ summary: "Talaffuzni o'chirish (permission kerak)" })
  @ApiOkResponse({ description: "Talaffuz o'chirildi" })
  @ApiNotFoundResponse({ description: 'Talaffuz topilmadi' })
  @RequirePermission(PERMISSIONS.PRONUNCIATIONS.DELETE)
  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.pronunciationService.remove(id);
  }
}
