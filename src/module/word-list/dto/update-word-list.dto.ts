import { PartialType } from '@nestjs/swagger';
import { CreateWordListDto } from './create-word-list.dto';

/** isDefault mijoz tomonidan o'zgartirilmaydi (whitelist uni rad etadi). */
export class UpdateWordListDto extends PartialType(CreateWordListDto) {}
