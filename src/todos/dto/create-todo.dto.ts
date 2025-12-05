import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsNotEmpty, IsOptional } from 'class-validator';

export class CreateTodoDto {
  @ApiProperty({
    example: 'Buy groceries',
    description: 'Todo title',
  })
  @IsNotEmpty()
  @IsString()
  title: string;

  @ApiProperty({
    example: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAA...',
    description: 'File in base64 format (optional)',
    required: false,
  })
  @IsOptional()
  @IsString()
  file?: string;
}

