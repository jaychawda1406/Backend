import { Router } from "express"
import {
    createNote,
    deleteNote,
    getNote,
    getNotes,
    updateNote
} from "../controllers/notes.controller.js"

const notesRouter = Router()

notesRouter.route("/")
    .get(getNotes)
    .post(createNote)

notesRouter.route("/:id")
    .get(getNote)
    .put(updateNote)
    .delete(deleteNote)

export default notesRouter
