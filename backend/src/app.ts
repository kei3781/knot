import express from 'express'
import cors from 'cors'

const app = express()

// CORS
app.use(
  cors({
    origin: 'http://localhost:5173',
    credentials: true,
  }),
)

// JSON
app.use(express.json())

// Health Check
app.get('/api/health', (_req, res) => {
  res.status(200).json({
    status: 'OK',
    message: 'Knot API is running',
  })
})

export default app