import { ObjectSchema } from 'joi';
import { NextFunction, Request, RequestHandler, Response } from 'express';
import { errorResponse } from '@utils/responseHandler';
import logger from '@utils/logger';

export const validationMiddleware = <T extends ObjectSchema>(type: T, value: 'body' | 'query' | 'params' | 'headers' = 'body'): RequestHandler => {
    return async (req: Request, res: Response, next: NextFunction) => {
        try {
            req[value] = await type.validateAsync(req[value]);
            return next();
        } catch (error) {
            logger.info('Validation error:', error);
            return errorResponse(res, (error as Error)?.message, 400);
        }
    };
};
