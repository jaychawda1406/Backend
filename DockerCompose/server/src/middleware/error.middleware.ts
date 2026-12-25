import type { ErrorRequestHandler } from "express"
import ApiError from "../utils/api-error.util.js"
import sendResponse from "../utils/response.util.js"

const errorMiddleware: ErrorRequestHandler = (error: unknown, _req, res, next) => {
    if (res.headersSent) {
        next(error)
        return
    }

    if (error instanceof ApiError) {
        sendResponse(res, error.statusCode, error.message)
        return
    }

    console.error("Unhandled request error:", error)
    sendResponse(res, 500, "Internal server error")
}

export default errorMiddleware
