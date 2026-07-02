import multer, { diskStorage, memoryStorage } from 'multer';

export let upload = multer({storage:multer.memoryStorage()});