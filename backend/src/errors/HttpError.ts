export class HttpError extends Error {
    statusCode: number;
    code: string;

    constructor(statusCode: number, message: string, code?: string) {
        super(message);

        this.statusCode = statusCode;
        this.code = code ?? 'UNKNOWN_ERROR';

        Error.captureStackTrace(this, this.constructor);
    }
}

export class BadRequestError extends HttpError {
    constructor(message = 'Bad request') {
        super(400, message, 'BAD_REQUEST');
    }
}

export class UnauthorizedError extends HttpError {
    constructor(message = 'Unauthorized') {
        super(401, message, 'UNAUTHORIZED');
    }
}

export class ForbiddenError extends HttpError {
    constructor(message = 'Forbidden') {
        super(403, message, 'FORBIDDEN');
    }
}

export class NotFoundError extends HttpError {
    constructor(message = 'Resource not found') {
        super(404, message, 'NOT_FOUND');
    }
}

export class ConflictError extends HttpError {
    constructor(message = 'Conflict') {
        super(409, message, 'CONFLICT');
    }
}

export class InternalServerError extends HttpError {
    constructor(message = 'Internal server error') {
        super(500, message, 'INTERNAL_SERVER_ERROR');
    }
}
