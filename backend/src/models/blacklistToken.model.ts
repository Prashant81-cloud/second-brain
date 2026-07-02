import mongoose from "mongoose";
import type { InferSchemaType } from "mongoose";


const blacklistTokenSchema = new mongoose.Schema({
token:{
    type:String,
    required:true,
    unique:true
},
createdAt:{
    type:Date,
    default:Date.now,
    expires:86400
}
})

export  type BlacklistToken = InferSchemaType<typeof blacklistTokenSchema>

export const blacklistTokenModel = mongoose.model('BlacklistToken', blacklistTokenSchema)