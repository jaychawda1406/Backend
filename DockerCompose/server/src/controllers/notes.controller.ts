import type { Request, Response } from "express"
import { isObjectIdOrHexString } from "mongoose"
import notesDAO from "../DAO/notes.dao.js"
import type { Note } from "../models/note.model.js"
import ApiError from "../utils/api-error.util.js"
import sendResponse from "../utils/response.util.js"

type NoteFields = Pick<Note, "title" | "content">

function isRecord(value: unknown): value is Record<string, unknown> {
    return typeof value === "object" && value !== null && !Array.isArray(value)
}

function getNoteFields(body: unknown): NoteFields
function getNoteFields(body: unknown, partial: true): Partial<NoteFields>
function getNoteFields(body: unknown, partial = false): NoteFields | Partial<NoteFields> {
    if (!isRecord(body)) {
        throw new ApiError(400, "Request body must be an object")
    }

    const allowedFields: (keyof NoteFields)[] = ["title", "content"]
    const unknownField = Object.keys(body).find((field) =>
        !allowedFields.some((allowedField) => allowedField === field)
    )
    if (unknownField) {
        throw new ApiError(400, `Unknown note field: ${unknownField}`)
    }

    const fields: Partial<NoteFields> = {}
    for (const field of allowedFields) {
        const value = body[field]
        if (value === undefined && partial) {
            continue
        }
        if (typeof value !== "string" || value.trim().length === 0) {
            throw new ApiError(400, `${field} must be a non-empty string`)
        }
        fields[field] = value.trim()
    }

    if (!partial) {
        if (typeof fields.title !== "string" || typeof fields.content !== "string") {
            throw new ApiError(400, "Both title and content are required")
        }
        return { title: fields.title, content: fields.content }
    }

    if (Object.keys(fields).length === 0) {
        throw new ApiError(400, "Provide at least one field to update")
    }

    return fields
}

function getNoteId(id: unknown): string {
    if (typeof id !== "string" || !isObjectIdOrHexString(id)) {
        throw new ApiError(400, "Invalid note ID")
    }
    return id
}

export async function createNote(req: Request, res: Response) {
    const fields = getNoteFields(req.body)
    const note = await notesDAO.create(fields)
    sendResponse(res, 201, "Note created successfully", note)
}

export async function getNotes(_req: Request, res: Response) {
    const notes = await notesDAO.findAll()
    sendResponse(res, 200, "Notes retrieved successfully", notes)
}

export async function getNote(req: Request, res: Response) {
    const note = await notesDAO.findById(getNoteId(req.params.id))
    if (!note) {
        throw new ApiError(404, "Note not found")
    }
    sendResponse(res, 200, "Note retrieved successfully", note)
}

export async function updateNote(req: Request, res: Response) {
    const fields = getNoteFields(req.body, true)
    const note = await notesDAO.updateById(getNoteId(req.params.id), fields)
    if (!note) {
        throw new ApiError(404, "Note not found")
    }
    sendResponse(res, 200, "Note updated successfully", note)
}

export async function deleteNote(req: Request, res: Response) {
    const note = await notesDAO.deleteById(getNoteId(req.params.id))
    if (!note) {
        throw new ApiError(404, "Note not found")
    }
    sendResponse(res, 200, "Note deleted successfully", note)
}
