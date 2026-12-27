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
import { Public } from '../../common/decorator/public.decorator';
import { PartOfSpeechService } from './part-of-speech.service';
import { CreatePartOfSpeechDto } from './dto/create-part-of-speech.dto';
import { UpdatePartOfSpeechDto } from './dto/update-part-of-speech.dto';
import { QueryPartOfSpeechDto } from './dto/query-part-of-speech.dto';

@ApiTags('Parts of speech')
@ApiAuth()
@UseGuards(AuthGuard, RolesGuard, PermissionGuard)
@Controller('parts-of-speech')
export class PartOfSpeechController {
  constructor(private readonly partOfSpeechService: PartOfSpeechService) {}

  @ApiOperation({ summary: "So'z turkumi yaratish (permission kerak)" })
  @ApiCreatedResponse({ description: "So'z turkumi yaratildi" })
  @ApiBadRequestResponse({ description: 'Validatsiya xatosi' })
  @ApiNotFoundResponse({ description: "Bog'langan yozuv topilmadi" })
  @ApiConflictResponse({ description: "So'z turkumi allaqachon mavjud" })
  @RequirePermission(PERMISSIONS.PARTS_OF_SPEECH.CREATE)
  @Post()
  create(@Body() dto: CreatePartOfSpeechDto) {
    return this.partOfSpeechService.create(dto);
  }

  @ApiOperation({
    summary: "So'z turkumi ro'yxati (pagination, qidiruv, filter)",
  })
  @ApiOkResponse({
    description: 'items va meta (total, page, limit, totalPages)',
  })
  @ApiBadRequestResponse({ description: "Query parametrlari noto'g'ri" })
  @Public()
  @Get()
  findAll(@Query() query: QueryPartOfSpeechDto) {
    return this.partOfSpeechService.findAll(query);
  }

  @ApiOperation({ summary: "So'z turkumini id bo'yicha olish" })
  @ApiOkResponse({ description: "So'z turkumi ma'lumotlari" })
  @ApiNotFoundResponse({ description: "So'z turkumi topilmadi" })
  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.partOfSpeechService.findOne(id);
  }

  @ApiOperation({ summary: "So'z turkumini tahrirlash (permission kerak)" })
  @ApiOkResponse({ description: "So'z turkumi yangilandi" })
  @ApiBadRequestResponse({ description: 'Validatsiya xatosi' })
  @ApiNotFoundResponse({
    description: "So'z turkumi yoki bog'langan yozuv topilmadi",
  })
  @ApiConflictResponse({ description: "So'z turkumi allaqachon mavjud" })
  @RequirePermission(PERMISSIONS.PARTS_OF_SPEECH.UPDATE)
  @Patch(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdatePartOfSpeechDto,
  ) {
    return this.partOfSpeechService.update(id, dto);
  }

  @ApiOperation({ summary: "So'z turkumini o'chirish (permission kerak)" })
  @ApiOkResponse({ description: "So'z turkumi o'chirildi" })
  @ApiNotFoundResponse({ description: "So'z turkumi topilmadi" })
  @ApiConflictResponse({ description: "Unga bog'langan yozuvlar mavjud" })
  @RequirePermission(PERMISSIONS.PARTS_OF_SPEECH.DELETE)
  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.partOfSpeechService.remove(id);
  }
}
