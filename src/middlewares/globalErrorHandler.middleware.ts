import { Request, Response, NextFunction } from 'express';

export const globalErrorHandler = (err: unknown, req: Request, res: Response, next: NextFunction) => {
    if (res.headersSent) {
        return next(err as Error);
    }
    const e = err as { status?: number; statusCode?: number; message?: string; code?: string; stack?: string };
    const status = e?.statusCode || e?.status || 500;
    const isServerError = status >= 500;
    const message = isServerError ? 'Unexpected error occurred' : e?.message || 'Request failed';

    console.error(message, {
        status,
        code: e?.code,
        path: req?.path,
        method: req?.method,
    });

    const body = { success: false, message, data: [], details: { stack: e?.stack } };

    return res.status(status).json(body);
};
