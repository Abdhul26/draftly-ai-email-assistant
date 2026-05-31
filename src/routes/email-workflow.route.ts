// routes/workflow.routes.ts

import express from 'express'
import { processUnreadEmailsController } from '../controllers/email-workflow.controller'

const router = express.Router()

// MAIN WORKFLOW ENDPOINT
router.post('/process-unread', processUnreadEmailsController)

export default router
