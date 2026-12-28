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
import { PropertyService } from './property.service';
import { CreatePropertyDto } from './dto/create-property.dto';
import { UpdatePropertyDto } from './dto/update-property.dto';
import { QueryPropertyDto } from './dto/query-property.dto';

@ApiTags('Properties')
@ApiAuth()
@UseGuards(AuthGuard, RolesGuard, PermissionGuard)
@Controller('properties')
export class PropertyController {
  constructor(private readonly propertyService: PropertyService) {}

  @ApiOperation({ summary: 'Xususiyat yaratish (permission kerak)' })
  @ApiCreatedResponse({ description: 'Xususiyat yaratildi' })
  @ApiBadRequestResponse({ description: 'Validatsiya xatosi' })
  @ApiNotFoundResponse({ description: "Bog'langan yozuv topilmadi" })
  @RequirePermission(PERMISSIONS.PROPERTIES.CREATE)
  @Post()
  create(@Body() dto: CreatePropertyDto) {
    return this.propertyService.create(dto);
  }

  @ApiOperation({
    summary: "Xususiyat ro'yxati (pagination, qidiruv, filter)",
    description:
      "Filterlar birgalikda ishlaydi: categoryId, languageId (kategoriya tili bo'yicha), search (value bo'yicha)",
  })
  @ApiOkResponse({
    description: 'items va meta (total, page, limit, totalPages)',
  })
  @ApiBadRequestResponse({ description: "Query parametrlari noto'g'ri" })
  @Get()
  findAll(@Query() query: QueryPropertyDto) {
    return this.propertyService.findAll(query);
  }

  @ApiOperation({ summary: "Xususiyatni id bo'yicha olish" })
  @ApiOkResponse({ description: "Xususiyat ma'lumotlari" })
  @ApiNotFoundResponse({ description: 'Xususiyat topilmadi' })
  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.propertyService.findOne(id);
  }

  @ApiOperation({ summary: 'Xususiyatni tahrirlash (permission kerak)' })
  @ApiOkResponse({ description: 'Xususiyat yangilandi' })
  @ApiBadRequestResponse({ description: 'Validatsiya xatosi' })
  @ApiNotFoundResponse({
    description: "Xususiyat yoki bog'langan yozuv topilmadi",
  })
  @RequirePermission(PERMISSIONS.PROPERTIES.UPDATE)
  @Patch(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdatePropertyDto,
  ) {
    return this.propertyService.update(id, dto);
  }

  @ApiOperation({ summary: "Xususiyatni o'chirish (permission kerak)" })
  @ApiOkResponse({ description: "Xususiyat o'chirildi" })
  @ApiNotFoundResponse({ description: 'Xususiyat topilmadi' })
  @RequirePermission(PERMISSIONS.PROPERTIES.DELETE)
  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.propertyService.remove(id);
  }
}
