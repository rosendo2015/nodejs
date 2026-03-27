import { AppError } from "@/utils/AppError";
import { Request, Response, NextFunction } from "express";
import { ZodArray } from "zod";

export function errorHandling(
    error: any,
    request: Request,
    response: Response,
    _: NextFunction

) {
    if (error instanceof AppError) {
        return response.status(error.statusCode).json({ message: error.message })
    }
    if (error instanceof ZodArray) {
        return response.status(400).json({ message: "Validation error", issues: error })
    }
    return response.status(500).json({ message: error.message })
}