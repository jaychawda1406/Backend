import { model, Schema, type InferSchemaType } from "mongoose"

const noteSchema = new Schema({
    title: {
        type: String,
        required: true,
        trim: true
    },
    content: {
        type: String,
        required: true,
        trim: true
    }
}, {
    timestamps: true
})

export type Note = InferSchemaType<typeof noteSchema>

const NoteModel = model("Note", noteSchema)

export default NoteModel
