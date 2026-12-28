import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsOptional, IsString, MaxLength } from 'class-validator';
import { SearchPaginationDto } from '../../../common/dto/pagination.dto';

export class QueryPermissionDto extends SearchPaginationDto {
  @ApiPropertyOptional({ type: String, example: 'words' })
  @IsOptional()
  @IsString()
  @MaxLength(32)
  resource?: string;
}
