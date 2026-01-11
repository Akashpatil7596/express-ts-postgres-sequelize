import { Response } from 'express';

export const successResponse = <T = unknown>(res: Response, data: T, message: string = 'Success', statusCode: number = 200) => {
    return res.status(statusCode).json({
        success: true,
        message,
        data,
    });
};

export const errorResponse = <T = unknown>(res: Response, error: string, statusCode: number = 400, data?: T) => {
    return res.status(statusCode).json({
        success: false,
        message: error || 'Something went wrong',
        data: data || ([] as T),
    });
};
