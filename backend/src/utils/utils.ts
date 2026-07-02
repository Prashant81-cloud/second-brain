import * as bcrypt from 'bcrypt'
import { env } from '../config/envConfig.js';
import  jwt from 'jsonwebtoken'
import crypto from 'crypto'
import type { Types } from 'mongoose';

export const hashPassword = async (input:string):Promise<string> => {
return await bcrypt.hash(input, 10);
}


export const generateToken = (id: string) => {

    const token = jwt.sign(
        { _id: id },
        env.JWT_SECRET,
        { expiresIn: '24h' }
    );

    return token
};



export const comparePassword = (
    password: string,
    hashedPassword: string
) => {
    return bcrypt.compare(password, hashedPassword);
};


export const  hashObjectId = (objectId:Types.ObjectId) => {
    return crypto.createHash('sha256')
                .update(objectId.toString())
                .digest('hex');
}