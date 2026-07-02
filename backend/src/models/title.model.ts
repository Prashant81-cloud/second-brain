import mongoose, { type InferSchemaType } from "mongoose";



const titleSchema = new mongoose.Schema({

    title:{
        type:String,
        required:true
    },
    hashedTitleId:{
        type:String,
        sparse: true,
        default:undefined
    },
    isShared:{
        type:Boolean,
        default:false
    },
    userId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'User',
        required:true
    }

})

titleSchema.index({userId:1, title:1},{unique:true})

export type Title = InferSchemaType<typeof titleSchema>

const titleModel = mongoose.model<Title>('Title', titleSchema)

export default titleModel;