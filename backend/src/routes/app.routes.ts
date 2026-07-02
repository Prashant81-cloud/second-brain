import express from "express";
import { authUser } from "../middlewares/auth.middleware.js";
import { canEditController, checkCanEditController, contentController, copyLinkContentController, deleteContentController, deleteTitleController, editContentController, getContentController, getLinkContentController, getTitleController, linkController, titleController, updateTitleController, uploadFilesController } from "../controllers/app.controller.js";
import { upload } from "../config/multer.config.js";

const router = express.Router();

//Title ke routes:- Done✅✅✅
router.post('/addTitle', authUser, titleController);
router.get('/getTitle', authUser, getTitleController);
router.delete('/:title/deleteTitle',authUser, deleteTitleController)
router.patch("/:title/updateTitle", authUser, updateTitleController);


//content ke routes:- Done✅✅✅
router.post('/:title/addContent', authUser, contentController);
router.get('/:title/getContent', authUser, getContentController);
router.delete('/:title/deleteContent',authUser, deleteContentController)


//Link ke routes
router.post('/:title/addLink', authUser, linkController)                                    //✅
router.get('/:title/:hashTitleId/getLinkContent', getLinkContentController)                 //✅                
router.patch('/:title/canEdit', authUser, canEditController)                                //✅
router.get("/:title/:hashTitleId/canEdit",checkCanEditController);                          //✅
router.post('/:title/:hashTitleId/addLinkContent', editContentController)                   //✅
router.post('/:title/:hashTitleId/copyLinkContent', authUser, copyLinkContentController)    //


//uploading file routes:-Done✅✅✅
router.post('/uploadFile',authUser, upload.single('doc'), uploadFilesController)

export default router;