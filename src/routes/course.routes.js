import express from 'express'
import {getUserCourses} from '../controllers/course.controller.js'
import { handleUserAssessment } from '../controllers/course.controller.js'
import { loadUser } from '../controllers/course.controller.js'
import { getCourseInfo } from '../controllers/course.controller.js'
import { requireAuth } from '../middleware/requireAuth.js'
import { requireMatric } from '../middleware/requireMatric.js'

const router = express.Router()

router.post('/login',requireAuth,loadUser)
router.post('/',requireAuth,requireMatric,getUserCourses)
router.post('/assess/:courseCode',requireAuth,requireMatric,handleUserAssessment)
router.post('/info/:courseCode',requireAuth,requireMatric,getCourseInfo)


export default router