import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsEnum, IsOptional } from 'class-validator';
import { SearchPaginationDto } from '../../../common/dto/pagination.dto';
import { Gender } from '../../../common/enum';

export class QueryUserDto extends SearchPaginationDto {
  @ApiPropertyOptional({ enum: Gender, example: Gender.male })
  @IsOptional()
  @IsEnum(Gender)
  gender?: Gender;
}
