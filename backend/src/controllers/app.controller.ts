import type { Request, Response } from "express";
import z from "zod";
import { createContent, createLink, createTitle, getAvailableCopiedTitle, updateTitle } from "../services/app.service.js";
import titleModel from "../models/title.model.js";
import { contentModel } from "../models/content.model.js";
import mongoose from "mongoose";
import { hashObjectId } from "../utils/utils.js";
import { linkModel } from "../models/shareLink.model.js";
import supbase from "../config/supabase.config.js";
import crypto from 'crypto'


const validateTitle = z.object({
    input:z.string().min(1, "Title cannot be empty")
})

export const titleController = async (req:Request, res:Response) => {

    const result =  validateTitle.safeParse(req.body)

    if(!result.success){
        return res.status(400).json(result.error)
    }

    const user = req.user


    if(!user){
        return res.status(401).json({message:"Invaild Auth"})
    }

try {
        const {input} = result.data;
    const userId = user._id;

    const title = await createTitle({input, userId});



    return res.status(201).json(title)
} catch (error) {

    if(error instanceof Error){
return res.status(400).json({
            message: error.message
        });
    }
    return res.status(500).json({message:"Something went wrong"})
}

}



export const getTitleController = async (req:Request, res:Response) => {

    const user = req.user;
    if(!user){
        return res.status(401).json({message:"Invaild Auth"})
    }

    const userId = user?._id;

try {

    const titlesArray = await titleModel.find({userId})




    return res.status(200).json({titles: titlesArray})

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


export const deleteTitleController = async (req:Request, res:Response) => {

    const userId = req.user?._id;

    if(!userId){
        return res.status(401).json({message:"Invaild Auth"})
    }

    const { title } = req.params;
    if(!title){
        return res.status(500).json({message:"Invalid Request"})
    }

    const session = await mongoose.startSession();


    try {
    const titleDoc = await titleModel.findOne({title:title, userId:userId})

if (!titleDoc) {
    return res.status(404).json({
        message: "Title not found"
    });
}

    const titleId = titleDoc._id

//sabse pehle deleting the content and the deleting the title.

session.startTransaction()

const deletedContent  =  await contentModel.deleteMany({userId:userId, titleId:titleId},{session})

const deletedTitle = await titleModel.deleteOne({_id:titleId, userId:userId},{session})

await session.commitTransaction();


return res.status(200).json({message:"delted successfully",deletedContent,deletedTitle})

    } catch (error) {
    await session.abortTransaction();

    if (error instanceof Error) {
        return res.status(500).json({
            message: error.message
        });
    }

    return res.status(500).json({
        message: "Internal Server Error"
    });
    } finally {
await session.endSession()
    }


}


const validateContent = z.object({
link: z.url("Please enter a valid URL"),
type:z.enum(["image", "video", "article", "audio"]),
heading:z.string(),
description:z.string()
})

export const contentController = async (req:Request, res:Response) => {

    const result = validateContent.safeParse(req.body)


    if(!result.success){
        return res.status(500).json(result.error)
    }


    const userId = req.user?._id;
    if(!userId){
        return res.status(401).json({message:"unauthrized"})
    }

    const { title } = req.params;
    if(!title){
        return res.status(500).json({message:"Invalid Request"})
    }

try {
    const titleDoc = await titleModel.findOne({title:title, userId:userId})

if (!titleDoc) {
    return res.status(404).json({
        message: "Title not found"
    });
}

    const titleId = titleDoc._id

const {link, type, heading, description} = result.data;

    const content = await createContent({link: link, type:type, heading:heading,description:description ,userId:userId, titleId:titleId})

    return res.status(201).json({message:"Content added!", content})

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


export const getContentController = async (req:Request, res:Response) => {

    const userId = req.user?._id;
    if(!userId){
        return res.status(401).json({message:"Unauthrized"})
    }

    const {title} = req.params;
    if(!title){
        return res.status(500).json({message:"Invalid Request"})
    }

try {

    const titleDoc = await titleModel.findOne({title:title, userId:userId})

if (!titleDoc) {
    return res.status(404).json({
        message: "Title not found"
    });
}

    const titleId = titleDoc._id

    const contentArray = await contentModel.find({userId, titleId})

    return res.status(200).json({contentArray})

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


export const deleteContentController = async (req:Request, res:Response) => {

const heading = req.body.heading;
const {title} = req.params;
const userId =  req.user?._id

if(!heading){
    return res.status(500).json("Content is needed")
}


if(!title){
    return res.status(500).json({message:"Invalid Request"})
}

if(!userId){
    return res.status(500).json({message:"Invalid Request"})
}


    const titleDoc = await titleModel.findOne({title:title, userId:userId})
    if (!titleDoc) {
    return res.status(404).json({
        message: "Title not found"
    });
}

    const titleId = titleDoc._id


try {

    const deletedContent = await contentModel.deleteOne({heading:heading, userId:userId, titleId:titleId })

        if (deletedContent.deletedCount === 0) {
            return res.status(404).json({
                message: "Content not found"
            });
        }

    return res.status(200).json({message:"Deleted Succesfully!!", deletedContent})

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


export const linkController = async (req:Request, res:Response) => {

    const user = req.user;
    if(!user){
        return res.status(401).json({message:"Invaild Auth"})
    }

    const userId = user?._id;

const title = req.params.title as string;
    if(!title){
        return res.status(500).json({message:"Invalid Request"})
    }

    try {

    const titleDoc = await titleModel.findOne({title:title, userId:userId})

if (!titleDoc) {
    return res.status(404).json({
        message: "Title not found"
    });
}

    const titleId = titleDoc._id

    const hashedTitleId =  hashObjectId(titleId)

    //updating isShared to true
    await titleModel.findOneAndUpdate({_id:titleId}, {isShared:true})

    const link = await createLink({hashTitleId:hashedTitleId, userId:userId, titleId:titleId, title:title})

    return res.status(201).json({message:"Link Created Successfully!!", link})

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


export const getLinkContentController = async (req:Request, res:Response) => {

const {hashTitleId, title} = req.params;

if(!hashTitleId || !title){
    return res.status(400).json({message:"Path is not correct"});
}

try {

const linkDoc = await linkModel.findOne({hashTitleId:hashTitleId, title:title});

if(!linkDoc){
return res.status(500).json({message:"No document found of this link"});
}

const titleId = linkDoc.titleId;

const contentArray = await contentModel.find({titleId:titleId}).select("-userId");

if (contentArray.length === 0) {
    return res.status(404).json({
        message: "No document found for this link"
    });
}



return res.status(200).json({contentArray})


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


export const canEditController = async (req:Request, res:Response) => {

    const user = req.user;
    if(!user){
        return res.status(500).json({message:"User not found"});
    }

    const title = req.params.title as string;
    if(!title){
        return res.status(500).json({message:"title is not found"})
    }

    const userId = user._id;

try {

    const result = await linkModel.updateOne({userId:userId, title:title}, {canEdit:true})

    if(result.modifiedCount === 0){
        return res.status(500).json({message:"Failed to update, please check your url once!!"})
    }

    return res.status(200).json({messaage:"Share brain can be edited now", result })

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

export const editContentController = async (req:Request, res:Response) => {



const {title, hashTitleId} = req.params

if(!hashTitleId || !title){
    return res.status(500).json({message:"invalid url"})
}

try {

const linkDoc = await linkModel.findOne({hashTitleId:hashTitleId, title:title});

if(!linkDoc){
    return res.status(500).json({message:"Invalid URL"})
}

if(!linkDoc.canEdit){
    return res.status(500).json({message:"Editing is disabled for this shared link!"})
}

const {titleId, userId} = linkDoc;


    const result = validateContent.safeParse(req.body)
    if(!result.success){
        return res.status(500).json(result.error)
    }



const {link, type, heading, description} = result.data;

    const content = await createContent({link: link, type:type, heading:heading, userId:userId, titleId:titleId, description:description})

    return res.status(201).json({message:"Content added!", content})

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


export const copyLinkContentController = async (req:Request, res:Response) => {


let title = req.params.title as string  
const hashTitleId = req.params.hashTitleId as string

if(!title || !hashTitleId){
    return res.status(500).json({message:"invalid url"})
}

const user = req.user;
if(!user){
    return res.status(500).json({message:"Please login!!"})
}

const userId = user._id;    //userId

const session = await mongoose.startSession();

try {

    session.startTransaction()
    const copiedTitle = await getAvailableCopiedTitle({title, userId, session});

const titleDoc = await createTitle({input:copiedTitle, userId:userId, session});



const newTitleId = titleDoc._id;    //titleId

const linkDoc = await linkModel.findOne({hashTitleId:hashTitleId, title:title});

if(!linkDoc){
return res.status(500).json({message:"No document found of this link"});
}

const titleId = linkDoc.titleId;

const contentArray = await contentModel.find({titleId:titleId}).select("-userId");

if (contentArray.length === 0) {
    return res.status(404).json({
        message: "No document found for this link"
    });
}

for(let i = 0; i < contentArray.length; i++){
    const content = contentArray[i];

if (!content) continue;
    const {heading,description, type, link} = content;

    await createContent({userId:userId, titleId:newTitleId, heading:heading,description:description ,type:type, link:link, session})
}

await session.commitTransaction();

return res.status(201).json({message:"added successfully!!"});



} catch (error) {
    await session.abortTransaction()

    if (error instanceof Error) {
        return res.status(401).json({
            message: error.message
        });
    }

    return res.status(500).json({
        message: "Internal Server Error"
    });
} finally {
session.endSession()
}







}

export const updateTitleController = async (req: Request, res: Response) => {

    const user = req.user;

    if (!user) {
        return res.status(401).json({
            message: "Unauthorized"
        });
    }

    const oldTitle = req.params.title as string;

    if (!oldTitle) {
        return res.status(400).json({
            message: "Invalid URL"
        });
    }

    const result = validateTitle.safeParse(req.body);

    if (!result.success) {
        return res.status(400).json(result.error);
    }

    const { input } = result.data;

    try {

        const updatedTitle = await updateTitle({
            userId: user._id,
            oldTitle,
            newTitle:input
        });

        return res.status(200).json({
            message: "Title updated successfully",
            updatedTitle
        });

    } catch (error) {

        if (error instanceof Error) {
            return res.status(400).json({
                message: error.message
            });
        }

        return res.status(500).json({
            message: "Internal Server Error"
        });
    }
};


export const uploadFilesController = async (req: Request, res: Response) => {

const file = req.file?.buffer

const fileName = req.file?.originalname

if(!file || !fileName){
    return res.status(500).json({message:"error uploading the file"})
}

try {

const storedFileName = `${crypto.randomUUID()}-${fileName}`;

const { error} = await supbase.storage.from('docs').upload(`uploads/${storedFileName}`, file);

        if (error) {
            return res.status(500).json({
                message: error.message
            });
        }

const {data:signedUrlData, error:signedUrlError} = await supbase.storage.from('docs').createSignedUrl(`uploads/${storedFileName}`,315360000)

console.log(signedUrlData);

if (signedUrlError) {
    return res.status(500).json({
        message: signedUrlError.message,
    });
}



return res.status(200).json({message:"Document uploaded successfully", signedUrl:signedUrlData.signedUrl, fileName})


} catch (error) {
            if (error instanceof Error) {
            return res.status(400).json({
                message: error.message
            });
        }
        return res.status(500).json({
            message: "Internal Server Error",
            error
        });
}

}



export const checkCanEditController = async (req: Request, res: Response) => {
    const { title, hashTitleId } = req.params;

if (!title || !hashTitleId) {
    return res.status(400).json({
    message: "Invalid URL",
    });
}

try {
    const linkDoc = await linkModel.findOne({
    title,
    hashTitleId,
    });

    if (!linkDoc) {
    return res.status(404).json({
        message: "Shared link not found",
    });
    }

    return res.status(200).json({
    canEdit: linkDoc.canEdit,
    });
} catch (error) {
    if (error instanceof Error) {
    return res.status(500).json({
        message: error.message,
    });
    }

    return res.status(500).json({
    message: "Internal Server Error",
    });
}
};
