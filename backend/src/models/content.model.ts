import mongoose from "mongoose";
import type {InferSchemaType} from "mongoose";


export const contentTypes = ['image', 'video', 'article', 'audio']

const contentSchema = new mongoose.Schema({

link: { 
    type: String, 
    required: true 
    },

type: { 
    type: String, 
    enum: contentTypes, 
    required: true 
    },

heading: { 
    type: String, 
    required: true 
    },

description:{
    type: String, 
    required: true 
},

userId: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'User', 
    required: true 
    },

titleId:{
    type: mongoose.Schema.Types.ObjectId,
    ref:'Title',
    required:true
    }

},{
    timestamps:true
});


export type Content = InferSchemaType<typeof contentSchema>

export const contentModel = mongoose.model<Content>('Content', contentSchema)
