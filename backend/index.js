
const express = require('express')
const cors = require('cors')
require('dotenv').config()

const app = express()

const PORT = process.env.PORT || 5000

app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:5173',
}))

app.use(express.json())

app.get('/', (req, res) => {
  res.send('CLARIMENS Backend is running!')
})

app.get('/api/health', (req, res) => {
  res.json({
    success: true,
    message: 'CLARIMENS API is working!',
  })
})

app.listen(PORT, () => {
  console.log(`CLARIMENS Backend running on port ${PORT}`)
})
