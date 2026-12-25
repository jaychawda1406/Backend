import express from "express"
import morgan from "morgan"
import errorMiddleware from "../middleware/error.middleware.js"
import notesRouter from "../routes/notes.routes.js"
import sendResponse from "../utils/response.util.js"

const app = express()

app.use(express.json())
app.use(morgan("dev"))

app.get("/api/health", (req, res) => {
    sendResponse(res, 200, "OK")
})

app.use("/api/notes", notesRouter)
app.use(errorMiddleware)

export default app