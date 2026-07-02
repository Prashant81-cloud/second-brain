import { userModel } from "../models/user.model.js"

interface User {
    firstname:string,
    lastname:string,
    username:string,
    email:string,
    password:string
}

export const createUser = async ({firstname,lastname ,username, email, password}:User) => {

    if(!firstname || !username || !email || !password){
        throw new Error("All fields are required");
    }

    const isUsernameAlreadyExist = await userModel.findOne({username});

    if(isUsernameAlreadyExist){
        throw new Error("Username already taken, please choose an diffrent one.")
    }

    const user = await userModel.create({
        fullname:{
        firstname, lastname}, 
        email:email,
        username:username ,
        password:password})

    return user;

}

