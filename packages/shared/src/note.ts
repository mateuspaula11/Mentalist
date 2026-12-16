import { z } from 'zod';

export const notePositionSchema = z.object({
  x: z.number().finite(),
  y: z.number().finite(),
});

export const createNoteSchema = z
  .object({
    title: z.string().trim().min(1).max(180).optional(),
    contentMarkdown: z.string().max(100_000),
    tags: z.array(z.string().trim().min(1).max(40)).max(30).default([]),
    metadata: z.record(z.string(), z.unknown()).optional(),
    x: z.number().finite().default(0),
    y: z.number().finite().default(0),
    color: z.string().regex(/^#[\da-fA-F]{6}$/).default('#FFF4B8'),
    rotation: z.number().min(-15).max(15).default(0),
  })
  .strict();

export type NotePosition = z.infer<typeof notePositionSchema>;
export type CreateNoteInput = z.infer<typeof createNoteSchema>;

export interface NoteDto {
  id: string;
  title: string | null;
  contentMarkdown: string;
  tags: string[];
  metadata: Record<string, unknown> | null;
  x: number;
  y: number;
  color: string;
  rotation: number;
  createdAt: string;
  updatedAt: string;
}
