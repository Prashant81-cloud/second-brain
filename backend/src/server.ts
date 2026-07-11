import http from 'http'
import {env} from './config/envConfig.js'
const port = env.PORT || 3000;
import  app  from './app.js';
import { logger } from './utils/logger.js';

const server = http.createServer(app);



server.listen(port, () => {
    logger.info(`Server is listening on port ${port}`, {
        port,
        nodeEnv: env.NODE_ENV
    })
})

process.on('unhandledRejection', (reason) => {
    logger.error('Unhandled promise rejection', {
        reason: reason instanceof Error ? reason.message : String(reason)
    });
});

process.on('uncaughtException', (error) => {
    logger.error('Uncaught exception', {
        error: error.message,
        stack: error.stack
    });
    process.exit(1);
});

