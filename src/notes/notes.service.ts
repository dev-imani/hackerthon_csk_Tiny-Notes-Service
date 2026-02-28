import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateNoteDto } from './dto/create-note.dto';
import { Note } from './entities/note.entity';

@Injectable()
export class NotesService {
  private notes: Note[] = [];
  private currentId = 1;

  create(createNoteDto: CreateNoteDto): Note {
    const note: Note = {
      id: this.currentId++,
      text: createNoteDto.text,
      createdAt: new Date().toISOString(),
    };
    this.notes.push(note);
    return note;
  }

  findAll(): Note[] {
    return this.notes;
  }

  findOne(id: number): Note {
    const note = this.notes.find((note) => note.id === id);
    if (!note) {
      throw new NotFoundException(`Note with ID ${id} not found`);
    }
    return note;
  }

  remove(id: number): void {
    const index = this.notes.findIndex((note) => note.id === id);
    if (index === -1) {
      throw new NotFoundException(`Note with ID ${id} not found`);
    }
    this.notes.splice(index, 1);
  }
}
