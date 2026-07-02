import type { Request, Response, NextFunction } from "express";
import jwt, { type JwtPayload } from 'jsonwebtoken';
import { env } from "../config/envConfig.js";
import { blacklistTokenModel } from "../models/blacklistToken.model.js";
import { userModel } from "../models/user.model.js";


interface AuthPayload extends JwtPayload{
    _id:string
}

export const authUser = async (req:Request, res:Response, next:NextFunction) => {

    const token =  req.cookies.token || req.headers.authorization?.split(' ')[ 1 ];

    if(!token){
        return res.status(500).json({message:'User not found, please login'});
    }

const isBlacklisted = await blacklistTokenModel.findOne({token});
if(isBlacklisted){
return res.status(403).json({message:'Unauthrized user'})
}

try {

    const payload =  jwt.verify(token, env.JWT_SECRET) as AuthPayload
    if(!payload){
        return res.status(401).json({message:'Unauthrized user'})
    }


    const userId = payload?._id

    const user = await userModel.findById(userId);

    if (!user) {
    return res.status(401).json({
        message: "User not found"
    });
}

    req.user = user
    next();

} catch (error) {

    if (error instanceof Error) {
        return res.status(401).json({
            message: error.message
        });
    }

    return res.status(500).json({
        message: "Internal Server Error"
    });
}



}