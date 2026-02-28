import { Injectable } from '@nestjs/common';

export interface Note {
  id: string;
  createdAt: Date;
  [key: string]: any;
}

@Injectable()
export class NotesService {
  private notes: Note[] = [];

  findAll() {
    return this.notes;
  }

  findOne(id: string) {
    return this.notes.find(note => note.id === id);
  }

  create(createNoteDto: any) {
    const newNote = {
      id: Date.now().toString(),
      ...createNoteDto,
      createdAt: new Date(),
    };
    this.notes.push(newNote);
    return newNote;
  }

  update(id: string, updateNoteDto: any) {
    const noteIndex = this.notes.findIndex(note => note.id === id);
    if (noteIndex > -1) {
      this.notes[noteIndex] = { ...this.notes[noteIndex], ...updateNoteDto };
      return this.notes[noteIndex];
    }
    return null;
  }

  remove(id: string) {
    const noteIndex = this.notes.findIndex(note => note.id === id);
    if (noteIndex > -1) {
      const removed = this.notes.splice(noteIndex, 1);
      return removed[0];
    }
    return null;
  }
}
