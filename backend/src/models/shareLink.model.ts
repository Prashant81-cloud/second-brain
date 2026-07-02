import mongoose, { type InferSchemaType } from "mongoose";




const linkSchema = new mongoose.Schema({
    hashTitleId:{
        type:String,
        unique:true,
        required:true

    },
title:{
    type:String,
    required:true
},
    userId:{
        type:mongoose.Schema.Types.ObjectId,
        required:true,
        ref:'User'

    },
    titleId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Title",
    required: true
},
    canEdit:{
        type:Boolean,
        default:false
    }
},{
    timestamps:true
})

export type Link = InferSchemaType<typeof linkSchema>

export const linkModel = mongoose.model<Link>('Link', linkSchema)