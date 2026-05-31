import express from 'express'
import { generateReply } from '../controllers/ai.controller'

const router = express.Router()

router.post('/reply', generateReply)

export default router
