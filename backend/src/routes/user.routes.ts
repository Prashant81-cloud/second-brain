import express from 'express'
import {loginController, logoutController, profileController, registerController} from '../controllers/user.controller.js'
import { authUser } from '../middlewares/auth.middleware.js';

const router = express.Router();


router.post('/register', registerController)
router.post('/login', loginController)
router.get('/profile',authUser ,profileController)
router.post('/logout',authUser ,logoutController)

export default router;