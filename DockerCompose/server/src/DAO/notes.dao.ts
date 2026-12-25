import type { Note } from "../models/note.model.js"
import NoteModel from "../models/note.model.js"

type NoteInput = Pick<Note, "title" | "content">
type NoteUpdate = Partial<NoteInput>

class NotesDAO {
    create(note: NoteInput) {
        return NoteModel.create(note)
    }

    findAll() {
        return NoteModel.find().sort({ createdAt: -1 })
    }

    findById(id: string) {
        return NoteModel.findById(id)
    }

    updateById(id: string, updates: NoteUpdate) {
        return NoteModel.findByIdAndUpdate(id, updates, {
            new: true,
            runValidators: true
        })
    }

    deleteById(id: string) {
        return NoteModel.findByIdAndDelete(id)
    }
}

export default new NotesDAO()
