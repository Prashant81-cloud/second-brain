import type { NextFunction, Request, Response } from 'express';
import crypto from 'crypto';
import { logger } from '../utils/logger.js';

export const requestLogger = (req: Request, res: Response, next: NextFunction) => {
    const startedAt = Date.now();
    req.requestId = crypto.randomUUID();
    res.setHeader('X-Request-Id', req.requestId);

    res.on('finish', () => {
        const durationMs = Date.now() - startedAt;
        const level = res.statusCode >= 500 ? 'error' : res.statusCode >= 400 ? 'warn' : 'info';

        logger[level]('request completed', {
            requestId: req.requestId,
            method: req.method,
            path: req.originalUrl,
            statusCode: res.statusCode,
            durationMs,
            ip: req.ip
        });
    });

    next();
}
