import { NextFunction, Request, Response } from 'express';

export type Controller<Params = {}, Body = {}, Query = {}> = (
    req: Request<Params, any, Body, Query>,
    res: Response,
    next: NextFunction,
) => void;
