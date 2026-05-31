import express from 'express'
const app = express()
import authRoutes from './routes/auth.routes'
import gmailRotes from './routes/gmail.route'
import aiRoutes from './routes/ai.route'
import draftRoute from './routes/draft.route'
import emailWorkflow from './routes/email-workflow.route'

app.use(express.json())
app.use(express.urlencoded({ extended: true }))
app.use('/api/v1/auth', authRoutes)
app.use('/api/v1/gmail', gmailRotes)
app.use('/api/v1/ai', aiRoutes)
app.use('/api/v1/draft', draftRoute)
app.use('/api/v1/workflow', emailWorkflow)

app.get('/', (req, res) => {
  res.send('Draftly backend is running 🚀')
})

export default app
