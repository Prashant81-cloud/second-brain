import type { ErrorRequestHandler, RequestHandler } from 'express';
import { env } from '../config/envConfig.js';
import { logger } from '../utils/logger.js';

export const notFoundHandler: RequestHandler = (req, res) => {
    res.status(404).json({
        message: `Route not found: ${req.method} ${req.originalUrl}`,
        requestId: req.requestId
    });
}

export const errorHandler: ErrorRequestHandler = (error, req, res, _next) => {
    logger.error('unhandled request error', {
        requestId: req.requestId,
        method: req.method,
        path: req.originalUrl,
        error: error instanceof Error ? error.message : String(error),
        stack: error instanceof Error ? error.stack : undefined
    });

    res.status(500).json({
        message: 'Internal Server Error',
        requestId: req.requestId,
        ...(env.NODE_ENV === 'development' && error instanceof Error ? {error: error.message} : {})
    });
}
