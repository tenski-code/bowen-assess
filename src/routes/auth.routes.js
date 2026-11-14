import express from 'express'
import {signUp} from '../controllers/auth.controller.js'
import { requireAuth } from '../middleware/requireAuth.js'
import { login } from '../controllers/auth.controller.js'
import { getUser } from '../controllers/auth.controller.js'
import { deleteUser } from '../controllers/auth.controller.js'

const router = express.Router()

router.post('/signup',signUp)
router.post('/login',login)
router.get('/',requireAuth,getUser)
router.delete('/delete',requireAuth,deleteUser)

export default router