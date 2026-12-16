import { Body, Controller, Get, Post } from '@nestjs/common';
import { createNoteSchema, type CreateNoteInput, type NoteDto } from '@mentalist/shared';
import { ZodValidationPipe } from '../common/pipes/zod-validation.pipe';
import { NotesService } from './notes.service';

@Controller('notes')
export class NotesController {
  constructor(private readonly notesService: NotesService) {}

  @Get()
  list(): Promise<NoteDto[]> {
    return this.notesService.list();
  }

  @Post()
  create(
    @Body(new ZodValidationPipe(createNoteSchema)) note: CreateNoteInput,
  ): Promise<NoteDto> {
    return this.notesService.create(note);
  }
}
