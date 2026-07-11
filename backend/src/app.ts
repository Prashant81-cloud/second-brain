import express from 'express';
import connectToDB from './db/db.js';
import userRoutes from './routes/user.routes.js'
import approutes from './routes/app.routes.js'
import cookieParser from 'cookie-parser'
import cors from 'cors'
import { env } from './config/envConfig.js';
import { errorHandler, notFoundHandler } from './middlewares/error.middleware.js';
import { requestLogger } from './middlewares/requestLogger.middleware.js';

connectToDB();

const  app = express();

const allowedOrigins = [
    env.FRONTEND_URL,
    env.CORS_ORIGIN,
    'http://localhost:5173'
].filter((origin): origin is string => Boolean(origin));

app.use(express.json());
app.use(express.urlencoded({extended:true}));
app.use(cookieParser());
app.use(cors({
    origin: (origin, callback) => {
        if(!origin || allowedOrigins.includes(origin)){
            callback(null, true);
            return;
        }

        callback(new Error(`CORS blocked origin: ${origin}`));
    },
    credentials: true
}));
app.use(requestLogger);

app.get('/health', (_req, res) => {
    res.status(200).json({status: 'ok'});
});


app.use(userRoutes)
app.use('/app',approutes)

app.use(notFoundHandler);
app.use(errorHandler);


export default app;
