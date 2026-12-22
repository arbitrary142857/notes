import type { TocPart } from "./courses.js";
import type { Note } from "./notes.js";

export function noteInTocPart(note: Note, part: TocPart): boolean {
  const start = note.lectures[0];
  const end = note.lectures[note.lectures.length - 1];
  return start >= part.from && end <= part.to;
}

export function groupNotesByTocParts(
  notes: Note[],
  parts: TocPart[],
): { part: TocPart; notes: Note[] }[] {
  return parts.map((part) => ({
    part,
    notes: notes.filter((note) => noteInTocPart(note, part)),
  }));
}
