import { ApiProperty } from '@nestjs/swagger';
import { IsOptional } from 'class-validator';
import { Transform } from 'class-transformer';

export class TodoQueryDto {
  @ApiProperty({
    example: 'true',
    description: 'Filter by completion status (true/false)',
    required: false,
  })
  @IsOptional()
  @Transform(({ value }) => {
    if (value === 'true') return true;
    if (value === 'false') return false;
    return undefined;
  })
  completed?: boolean;
}

