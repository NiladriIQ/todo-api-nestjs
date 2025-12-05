import {
  Injectable,
  NotFoundException,
  ForbiddenException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateTodoDto } from './dto/create-todo.dto';
import { UpdateTodoDto } from './dto/update-todo.dto';
import { TodoQueryDto } from './dto/todo-query.dto';
import * as crypto from 'crypto';
import * as path from 'path';
import * as fs from 'fs';

@Injectable()
export class TodosService {
  constructor(private prisma: PrismaService) {}

  private generateFileLink(fileName: string): string {
    // In production, this would be a proper URL - like a file storage/CDN
    return `/files/${fileName}`;
  }

  private async saveBase64File(base64String: string): Promise<{
    fileName: string;
    filePath: string;
  }> {
    // Extract mime type and data from base64 string
    const matches = base64String.match(/^data:([A-Za-z-+\/]+);base64,(.+)$/);
    
    if (!matches || matches.length !== 3) {
      throw new Error('Invalid base64 file format');
    }

    const mimeType = matches[1];
    const base64Data = matches[2];
    const buffer = Buffer.from(base64Data, 'base64');

    // Generate unique filename
    const extension = mimeType.split('/')[1] || 'bin';
    const fileName = `${crypto.randomUUID()}.${extension}`;
    
    // Create uploads directory if it doesn't exist
    const uploadsDir = path.join(process.cwd(), 'uploads');
    if (!fs.existsSync(uploadsDir)) {
      fs.mkdirSync(uploadsDir, { recursive: true });
    }

    const filePath = path.join(uploadsDir, fileName);
    fs.writeFileSync(filePath, buffer);

    return { fileName, filePath };
  }

  async create(userId: string, createTodoDto: CreateTodoDto) {
    const { title, file } = createTodoDto;

    let fileBase64: string | null = null;
    let fileLink: string | null = null;

    if (file) {
      // Save file and get file info
      const { fileName } = await this.saveBase64File(file);
      fileLink = this.generateFileLink(fileName);
      fileBase64 = file; // Store original base64
    }

    const todo = await this.prisma.todo.create({
      data: {
        title,
        fileBase64,
        fileLink,
        userId,
      },
    });

    return {
      ...todo,
      file: todo.fileBase64,
    };
  }

  async findAll(userId: string, query: TodoQueryDto) {
    const where: any = { userId };

    if (query.completed !== undefined) {
      where.isCompleted = query.completed;
    }

    const todos = await this.prisma.todo.findMany({
      where,
      orderBy: { createdAt: 'desc' },
    });

    return todos.map((todo) => ({
      id: todo.id,
      title: todo.title,
      isCompleted: todo.isCompleted,
      file: todo.fileBase64,
      fileLink: todo.fileLink,
      createdAt: todo.createdAt,
      updatedAt: todo.updatedAt,
    }));
  }

  async findOne(id: string, userId: string) {
    const todo = await this.prisma.todo.findUnique({
      where: { id },
    });

    if (!todo) {
      throw new NotFoundException('Todo not found');
    }

    if (todo.userId !== userId) {
      throw new ForbiddenException('You do not have access to this todo');
    }

    return {
      id: todo.id,
      title: todo.title,
      isCompleted: todo.isCompleted,
      file: todo.fileBase64,
      fileLink: todo.fileLink,
      createdAt: todo.createdAt,
      updatedAt: todo.updatedAt,
    };
  }

  async update(id: string, userId: string, updateTodoDto: UpdateTodoDto) {
    const todo = await this.prisma.todo.findUnique({
      where: { id },
    });

    if (!todo) {
      throw new NotFoundException('Todo not found');
    }

    if (todo.userId !== userId) {
      throw new ForbiddenException('You do not have access to this todo');
    }

    const updatedTodo = await this.prisma.todo.update({
      where: { id },
      data: updateTodoDto,
    });

    return {
      id: updatedTodo.id,
      title: updatedTodo.title,
      isCompleted: updatedTodo.isCompleted,
      file: updatedTodo.fileBase64,
      fileLink: updatedTodo.fileLink,
      createdAt: updatedTodo.createdAt,
      updatedAt: updatedTodo.updatedAt,
    };
  }
}

