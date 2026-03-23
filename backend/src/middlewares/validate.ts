import { z } from 'zod';
import { Request, Response, NextFunction } from 'express';

type Schema = {
    body?: z.ZodType;
    params?: z.ZodType;
};

export const validate = (schemas: Schema) => (req: Request, res: Response, next: NextFunction) => {
    try {
        if (schemas.body) {
            req.body = schemas.body.parse(req.body);
        }

        if (schemas.params) {
            schemas.params.parse(req.params);
        }

        next();
    } catch (error) {
        next(error);
    }
};
