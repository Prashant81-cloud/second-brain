import express from 'express';
import connectToDB from './db/db.js';
import userRoutes from './routes/user.routes.js'
import approutes from './routes/app.routes.js'
import cookieParser from 'cookie-parser'
import cors from 'cors'

connectToDB();

const  app = express();

app.use(express.json());
app.use(express.urlencoded({extended:true}));
app.use(cookieParser());
app.use(cors());


app.use(userRoutes)
app.use('/app',approutes)



export default app;