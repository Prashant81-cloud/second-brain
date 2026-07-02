import type { Request, Response, NextFunction } from "express"
import * as z from 'zod'
import {createUser} from '../services/user.service.js'
import { userModel } from "../models/user.model.js"
import { comparePassword, generateToken, hashPassword } from "../utils/utils.js"
import { blacklistTokenModel } from "../models/blacklistToken.model.js"

const registerSchema = z.object({
fullname:z.object({
    firstname: z.string().min(3, 'First name must be  minimum three characters long'),
    lastname: z.string().min(3, 'Last name must be  minimum three characters long'),
}),
    username:z.string().min(6,'Username should be minimum 6 characters long'),
    email:z.email({message:'Valid email is required'}),
    password:z.string().min(6, 'Password must be  minimum 6 characters long')
})

export const registerController = async (req:Request, res:Response) => {




    let result =  registerSchema.safeParse(req.body)

    if(!result.success){
        return res.status(400).json(result.error)
    }

    let {fullname ,email, username, password} =  result.data;
    let {firstname, lastname} = fullname;



const isUserAlready = await userModel.findOne({email});
if(isUserAlready){
    return res.status(400).json({message:'User Already Exist'})
}

    try {
        password = await hashPassword(password);

        const user = await createUser({firstname,lastname,email,username, password});

        const token =  generateToken(user._id.toString())

        return res.status(201).json({token, user})

    } catch (error) {
        res.status(500).json(error)

    }


}





const loginSchema = z.object({
    identifier:z.string().min(3),
    password:z.string().min(6, 'Password must be  minimum 6 characters long')
})

export const loginController = async (req:Request, res:Response) => {


    const result = loginSchema.safeParse(req.body);
    if(!result.success){
        return res.status(400).json(result.error)
    }



    const {identifier, password} = result.data;

    try {
        
const user = await userModel.findOne({$or:[
        {username:identifier},
        {email:identifier}
    ]}).select('+password');

    if(!user){
        return res.status(401).json({message:"User does not exist"})
    }

    const isMatch = await comparePassword(password, user.password);

    if(!isMatch){
        return res.status(401).json({message:"Username or password incorrect"})
    }

    const token = generateToken(user._id.toString());

    return res.status(200).json({token, user})


    } catch (error) {
        return res.status(500).json(`Login Error: ${error}`)
    }

}




export const profileController = async (req:Request, res:Response) => {

const user = req.user;
if(!user){
    return res.status(500).json({message:'Please reLogin'})
}


return res.status(200).json(user)

}



export const logoutController = async (req:Request, res:Response) => {



    const token = await req.cookies.token || req.headers.authorization?.split(' ')[ 1 ];

    if(!token){
        return res.status(500).json({message:'Token is required'});
    }

    await blacklistTokenModel.create({token});
res.clearCookie("token");
    return res.status(200).json({message:"User logout Successfully"})

}