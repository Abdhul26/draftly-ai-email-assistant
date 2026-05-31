import express from 'express'
import {
  approveDraft,
  listDrafts,
  rejectDraft,
  sendDraft,
  testAI,
} from '../controllers/draft.controller'

const router = express.Router()

router.post('/test-ai', testAI)
router.get('/', listDrafts)
router.post('/:id/approve', approveDraft)
router.post('/:id/reject', rejectDraft)
router.post('/:id/send', sendDraft)

export default router
