import { Request, Response, NextFunction } from 'express';
import { HttpError } from '../errors/HttpError';
import z, { ZodError } from 'zod';

export function errorMiddleware(err: Error, req: Request, res: Response, next: NextFunction) {
    if (err instanceof ZodError) {
        return res.status(400).json({
            error: {
                code: 'VALIDATION_ERROR',
                message: 'Invalid request payload',
                details: z.treeifyError(err),
            },
        });
    }

    if (err instanceof HttpError) {
        return res.status(err.statusCode).json({
            error: {
                code: err.code,
                message: err.message,
            },
        });
    }

    console.error("Unexpected error:", err);

    res.status(500).json({
        error: {
            code: 'INTERNAL_SERVER_ERROR',
            message: 'Unexpected error',
        },
    });
}
