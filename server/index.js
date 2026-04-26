const cors = require('cors')
const dotenv = require('dotenv')
const express = require('express')
const mongoose = require('mongoose')

dotenv.config()

const app = express()
const PORT = process.env.PORT || 5000
const allowedOrigins = (process.env.CLIENT_ORIGIN || '')
  .split(',')
  .map((origin) => origin.trim())
  .filter(Boolean)

const contactSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, trim: true },
    message: { type: String, required: true, trim: true },
  },
  { timestamps: true }
)

const Contact = mongoose.model('Contact', contactSchema)

app.set('trust proxy', 1)

app.use(
  cors({
    origin(origin, callback) {
      // Allow server-to-server requests and configured browser origins.
      if (!origin || allowedOrigins.length === 0 || allowedOrigins.includes(origin)) {
        return callback(null, true)
      }
      return callback(new Error('Not allowed by CORS'))
    },
    methods: ['GET', 'POST', 'OPTIONS'],
    credentials: true,
  })
)
app.use(express.json({ limit: '200kb' }))

app.get('/', (_req, res) => {
  res.status(200).json({ message: 'Portfolio API is running.' })
})

app.get('/health', (_req, res) => {
  res.status(200).json({ status: 'ok' })
})

app.post('/contact', async (req, res) => {
  try {
    const { name, email, message } = req.body
    if (!name || !email || !message) {
      return res.status(400).json({ error: 'All fields are required.' })
    }

    const created = await Contact.create({ name, email, message })
    return res.status(201).json({ message: 'Message stored.', id: created._id })
  } catch (error) {
    return res.status(500).json({ error: 'Failed to store message.' })
  }
})

app.use((error, _req, res, _next) => {
  if (error?.message === 'Not allowed by CORS') {
    return res.status(403).json({ error: 'CORS blocked this request origin.' })
  }
  return res.status(500).json({ error: 'Internal server error.' })
})

async function startServer() {
  if (!process.env.MONGO_URI) {
    console.error('Missing MONGO_URI in environment variables.')
    process.exit(1)
  }

  try {
    await mongoose.connect(process.env.MONGO_URI)
    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`)
    })
  } catch (error) {
    console.error('MongoDB connection failed:', error.message)
    process.exit(1)
  }
}

startServer()
