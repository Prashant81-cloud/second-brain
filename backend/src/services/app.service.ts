import type { ClientSession, Types } from "mongoose"
import titleModel from "../models/title.model.js"
import { contentModel } from "../models/content.model.js";
import { linkModel } from "../models/shareLink.model.js";



export const createTitle = async ({input, userId, session}:{input:string, userId:Types.ObjectId, session?:ClientSession}) => {

    if(!input || !userId){
        throw new Error('All feilds are required')
    }

    const isTitleAlready = await titleModel.findOne({title:input, userId}).session(session as ClientSession);

    if(isTitleAlready){
        throw new Error('This title name is already in use')
    }

    const title = await titleModel.create({
        title: input,
        userId:userId
    })


    return title;

}

export const getAvailableCopiedTitle = async ({
    title,
    userId,
    session
}: {
    title: string;
    userId: Types.ObjectId;
    session?: ClientSession;
}) => {
    const baseTitle = `Copy of ${title}`;
    let candidateTitle = baseTitle;
    let copyNumber = 2;

    while(await titleModel.findOne({title: candidateTitle, userId}).session(session as ClientSession)){
        candidateTitle = `${baseTitle} (${copyNumber})`;
        copyNumber += 1;
    }

    return candidateTitle;
}

interface Content{
    link:string,
    type:string,
    heading:string,
    userId:Types.ObjectId,
    titleId:Types.ObjectId,
    session?:ClientSession,
    description:string
}

export const createContent = async({link,type,heading,userId, titleId,description ,session}:Content) => {

    if( !link || !type || !heading || !userId || !titleId || !description){
        throw new Error('All feilds are Required')
    }

try {

    const content = await  contentModel.create({
    link: link,
    type: type,
    heading: heading,
    userId: userId, 
    titleId: titleId,
    description:description
    })
    


    return content;

} catch (error) {
    throw new Error(`${error}`)
}


}


export const createLink = async ({hashTitleId, userId, titleId, title}:{hashTitleId: string, userId:Types.ObjectId,titleId:Types.ObjectId, title:string }) => {

if(!hashTitleId || !userId || !titleId || !title){
            throw new Error('All feilds are Required')
}

const existing = await linkModel.findOne({hashTitleId:hashTitleId});
if(existing){
return existing;
}

const link = await linkModel.create({hashTitleId:hashTitleId, userId:userId, titleId:titleId, title:title});

return link;

}


export const updateTitle = async ({
    userId,
    oldTitle,
    newTitle
}: {
    userId: Types.ObjectId;
    oldTitle: string;
    newTitle: string;
}) => {

    if (!userId || !oldTitle || !newTitle) {
        throw new Error("All fields are required");
    }

    const existing = await titleModel.findOne({
        title: newTitle,
        userId
    });

    if (existing) {
        throw new Error("Title already exists");
    }

    const updatedTitle = await titleModel.findOneAndUpdate(
        {
            title: oldTitle,
            userId
        },
        {
            title: newTitle
        },
        {
            new: true
        }
    );

    if (!updatedTitle) {
        throw new Error("Title not found");
    }

    await linkModel.findOneAndUpdate(
        {
            titleId: updatedTitle._id
        },
        {
            title: newTitle
        }
    );

    return updatedTitle;
};
