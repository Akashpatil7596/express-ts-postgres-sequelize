import rateLimit from 'express-rate-limit';
import { Request, Response } from 'express';
import logger from '@utils/logger';
import { getClientIp, isIpWhitelisted } from '@config/rateLimit.config';

/**
 * Custom handler for rate limit exceeded
 * Includes CORS headers to prevent CORS errors
 */
const rateLimitHandler = (req: Request, res: Response) => {
    const retryAfter = res.getHeader('Retry-After');
    logger.info('Rate limit exceeded', {
        ip: req.ip,
    });

    // Set CORS headers BEFORE sending response
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, PATCH');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization, tenant_id');

    logger.warn('Rate limit exceeded', {
        ip: req.ip,
        path: req.path,
        method: req.method,
        retryAfter,
    });

    // Send response directly with CORS headers
    return res.status(429).json({
        success: false,
        message: `Too many requests from this IP`,
        data: [],
    });
};

/**
 * Global rate limiter - applies to all routes
 * 50 requests per minute per IP
 * Whitelisted IPs bypass this limit
 */
export const globalRateLimiter = rateLimit({
    windowMs: 60 * 1000, // 1 minute
    max: 500, // Limit each IP to 50 requests per minute
    message: 'Too many requests from this IP, please try again later.',
    standardHeaders: true,
    legacyHeaders: false,
    handler: rateLimitHandler,
    skip: (req: Request) => {
        const clientIp = getClientIp({
            headers: req.headers as Record<string, string>,
            connection: req.connection as { remoteAddress: string },
            socket: req.socket as { remoteAddress: string },
            ip: req.ip,
        });
        logger.debug(`Client IP: ${clientIp}`);

        const whitelisted = isIpWhitelisted(clientIp);
        logger.debug(`Whitelisted: ${whitelisted}`);

        if (whitelisted) {
            logger.debug(`Rate limit skipped for whitelisted IP: ${clientIp}`);
        }

        return whitelisted;
    },
});

export default {
    globalRateLimiter,
};
