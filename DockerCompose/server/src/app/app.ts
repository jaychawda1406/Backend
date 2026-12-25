import express from "express"
import morgan from "morgan"
import sendResponse from "../utils/response.util.js"

const app = express()

app.use(express.json())
app.use(morgan("dev"))

app.get("/api/health", (req, res) => {
    sendResponse(res, 200, "OK")
})

export default app