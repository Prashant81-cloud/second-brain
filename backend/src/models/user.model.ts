import mongoose from 'mongoose';
import type {Document, InferSchemaType, HydratedDocument} from 'mongoose'



const userSchema = new mongoose.Schema({
    fullname:{
        firstname:{
            type:String,
            required:true,
            minlength:[3,'First name must be 3 minimum three characters long'],
        },
        lastname:{
            type:String,
            minlength:[3,'Last name must be 3 minimum three characters long']
        }
    },
    username:{
        type:String,
        required:true,
        minlength:[6,'Username should be minimum 6 characters long'],
        unique:true
    },
    email:{
        type:String,
        required:true,
        match: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
        unique:true
    },
    password:{
        type:String,
        required:true,
        minlength:[6,'Password must be minimum 6 characters long'],
        select:false
    }
},   
{
        timestamps:true
    })




export type User = InferSchemaType<typeof userSchema>


export type UserDocument = HydratedDocument<User>


export const userModel = mongoose.model<User>('User', userSchema);