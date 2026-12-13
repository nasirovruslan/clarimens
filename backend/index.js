const express = require('express')
const cors = require('cors')
require('dotenv').config()

const authRoutes = require('./routes/auth')
const adminRoutes = require('./routes/admin')
const categoriesRoutes = require('./routes/categories')
const articlesRoutes = require('./routes/articles')
const questionsRoutes = require('./routes/questions')
const answersRoutes = require('./routes/answers')

const app = express()
const PORT = process.env.PORT || 5000

app.use(
  cors({
    origin: process.env.FRONTEND_URL || 'http://localhost:5173',
  })
)

app.use(express.json())

// Ana səhifə
app.get('/', (req, res) => {
  res.send('CLARIMENS Backend is running!')
})

// API bağlantısının yoxlanılması
app.get('/api/health', (req, res) => {
  res.json({
    success: true,
    message: 'CLARIMENS API is working!',
  })
})

// Authentication routes
app.use('/api/auth', authRoutes)

// Admin routes
app.use('/api/admin', adminRoutes)

// Categories routes
app.use('/api/categories', categoriesRoutes)

// Articles routes
app.use('/api/articles', articlesRoutes)

// Questions routes
app.use('/api/questions', questionsRoutes)

// Answers routes
app.use('/api/answers', answersRoutes)

// Server
app.listen(PORT, () => {
  console.log(`CLARIMENS Backend running on port ${PORT}`)
})