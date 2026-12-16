import { Injectable } from '@nestjs/common';
import { Prisma } from '../generated/prisma/client';
import { type CreateNoteInput, type NoteDto } from '@mentalist/shared';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class NotesService {
  constructor(private readonly prisma: PrismaService) {}

  async list(): Promise<NoteDto[]> {
    const notes = await this.prisma.note.findMany({
      orderBy: { updatedAt: 'desc' },
    });
    return notes.map((note) => this.toDto(note));
  }

  async create(input: CreateNoteInput): Promise<NoteDto> {
    const note = await this.prisma.note.create({
      data: {
        title: input.title,
        contentMarkdown: input.contentMarkdown,
        tags: input.tags,
        x: input.x,
        y: input.y,
        color: input.color,
        rotation: input.rotation,
        ...(input.metadata === undefined
          ? {}
          : { metadata: input.metadata as Prisma.InputJsonValue }),
      },
    });

    return this.toDto(note);
  }

  private toDto(note: {
    id: string;
    title: string | null;
    contentMarkdown: string;
    tags: string[];
    metadata: Prisma.JsonValue | null;
    x: number;
    y: number;
    color: string;
    rotation: number;
    createdAt: Date;
    updatedAt: Date;
  }): NoteDto {
    return {
      id: note.id,
      title: note.title,
      contentMarkdown: note.contentMarkdown,
      tags: note.tags,
      metadata: note.metadata as Record<string, unknown> | null,
      x: note.x,
      y: note.y,
      color: note.color,
      rotation: note.rotation,
      createdAt: note.createdAt.toISOString(),
      updatedAt: note.updatedAt.toISOString(),
    };
  }
}
