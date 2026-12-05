import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Post,
  Query,
  UseGuards,
} from '@nestjs/common';
import {
  ApiBadRequestResponse,
  ApiConflictResponse,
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
import { MeaningPropertyService } from './meaning-property.service';
import { CreateMeaningPropertyDto } from './dto/create-meaning-property.dto';
import { QueryMeaningPropertyDto } from './dto/query-meaning-property.dto';

// Bog'lovchi (linker) jadval: kalit meaningId + propertyId juftligi
@ApiTags('Meaning properties')
@ApiAuth()
@UseGuards(AuthGuard, RolesGuard, PermissionGuard)
@Controller('meaning-properties')
export class MeaningPropertyController {
  constructor(private readonly meaningPropertyService: MeaningPropertyService) {}

  @ApiOperation({ summary: "Ma'no xususiyati bog'lash (permission kerak)" })
  @ApiCreatedResponse({ description: "Bog'lanish yaratildi" })
  @ApiBadRequestResponse({ description: 'Validatsiya xatosi' })
  @ApiNotFoundResponse({ description: "Bog'lanadigan yozuv topilmadi" })
  @ApiConflictResponse({ description: "Bu bog'lanish allaqachon mavjud" })
  @RequirePermission(PERMISSIONS.MEANING_PROPERTIES.CREATE)
  @Post()
  create(@Body() dto: CreateMeaningPropertyDto) {
    return this.meaningPropertyService.create(dto);
  }

  @ApiOperation({ summary: "Ma'no xususiyati ro'yxati (meaningId / propertyId bo'yicha filter)" })
  @ApiOkResponse({ description: "items va meta (total, page, limit, totalPages)" })
  @ApiBadRequestResponse({ description: "Query parametrlari noto'g'ri" })
  @Get()
  findAll(@Query() query: QueryMeaningPropertyDto) {
    return this.meaningPropertyService.findAll(query);
  }

  @ApiOperation({ summary: "Ma'no xususiyatini kalit juftligi bo'yicha olish" })
  @ApiOkResponse({ description: "Bog'lanish ma'lumotlari" })
  @ApiNotFoundResponse({ description: "Bog'lanish topilmadi" })
  @Get(':meaningId/:propertyId')
  findOne(
    @Param('meaningId', ParseIntPipe) meaningId: number,
    @Param('propertyId', ParseIntPipe) propertyId: number,
  ) {
    return this.meaningPropertyService.findOne(meaningId, propertyId);
  }

  @ApiOperation({ summary: "Ma'no xususiyatini o'chirish (permission kerak)" })
  @ApiOkResponse({ description: "Bog'lanish o'chirildi" })
  @ApiNotFoundResponse({ description: "Bog'lanish topilmadi" })
  @RequirePermission(PERMISSIONS.MEANING_PROPERTIES.DELETE)
  @Delete(':meaningId/:propertyId')
  remove(
    @Param('meaningId', ParseIntPipe) meaningId: number,
    @Param('propertyId', ParseIntPipe) propertyId: number,
  ) {
    return this.meaningPropertyService.remove(meaningId, propertyId);
  }
}
