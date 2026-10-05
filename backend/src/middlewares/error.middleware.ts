import type { Request, Response, NextFunction } from "express";
import {ApiError} from '../utils/ApiError.js'

const ApiErrorHandler(err: Error | ApiError, req: Request, res: Response, next: NextFunction)=> {
    if (err instanceof ApiError) {
        return res.status(400).json({
            success: false,
            message: err.message
        })
    }
}

export default ApiErrorHandler