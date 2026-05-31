import express from 'express'
import { listEmails, getEmailById } from '../controllers/gmail.controller'

const router = express.Router()

/**
 * STEP 1: Get list of emails (IDs only)
 */
router.get('/messages', listEmails)

/**
 * STEP 2: Get full email by ID
 */
router.get('/messages/:id', getEmailById)

export default router
