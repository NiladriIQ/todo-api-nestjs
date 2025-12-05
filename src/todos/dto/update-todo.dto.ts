import { ApiProperty } from '@nestjs/swagger';
import { IsBoolean, IsOptional } from 'class-validator';

export class UpdateTodoDto {
  @ApiProperty({
    example: true,
    description: 'Todo completion status',
    required: false,
  })
  @IsOptional()
  @IsBoolean()
  isCompleted?: boolean;
}

