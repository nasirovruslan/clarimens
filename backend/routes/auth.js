
const express = require('express')
const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken')
const pool = require('../db')

const {
  authenticate,
  requireAdmin,
} = require('../middleware/authMiddleware')

const router = express.Router()

// ==========================================
// REGISTER — QEYDİYYAT
// ==========================================

router.post('/register', async (req, res) => {
  try {
    const { name, email, password } = req.body || {}

    if (
      typeof name !== 'string' ||
      typeof email !== 'string' ||
      typeof password !== 'string'
    ) {
      return res.status(400).json({
        success: false,
        message: 'Bütün xanaları doldurun.',
      })
    }

    const cleanName = name.trim()
    const cleanEmail = email.trim().toLowerCase()

    if (cleanName.length < 2 || cleanName.length > 100) {
      return res.status(400).json({
        success: false,
        message: 'Ad 2-100 simvol arasında olmalıdır.',
      })
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

    if (!emailRegex.test(cleanEmail) || cleanEmail.length > 255) {
      return res.status(400).json({
        success: false,
        message: 'Düzgün email ünvanı daxil edin.',
      })
    }

    if (
      password.length < 8 ||
      Buffer.byteLength(password, 'utf8') > 72
    ) {
      return res.status(400).json({
        success: false,
        message: 'Şifrə ən azı 8 simvol və maksimum 72 bayt olmalıdır.',
      })
    }

    const existingUser = await pool.query(
      'SELECT id FROM users WHERE email = $1',
      [cleanEmail]
    )

    if (existingUser.rows.length > 0) {
      return res.status(409).json({
        success: false,
        message: 'Bu email artıq qeydiyyatdan keçib.',
      })
    }

    const passwordHash = await bcrypt.hash(password, 12)

    const result = await pool.query(
      `INSERT INTO users (name, email, password_hash, role)
       VALUES ($1, $2, $3, 'user')
       RETURNING id, name, email, role, created_at`,
      [cleanName, cleanEmail, passwordHash]
    )

    return res.status(201).json({
      success: true,
      message: 'Qeydiyyat uğurla tamamlandı.',
      user: result.rows[0],
    })
  } catch (error) {
    if (error.code === '23505') {
      return res.status(409).json({
        success: false,
        message: 'Bu email artıq qeydiyyatdan keçib.',
      })
    }

    console.error('Register error:', error.code || error.name)

    return res.status(500).json({
      success: false,
      message: 'Server xətası baş verdi.',
    })
  }
})

// ==========================================
// LOGIN — HESABA GİRİŞ
// ==========================================

router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body || {}

    if (
      typeof email !== 'string' ||
      typeof password !== 'string' ||
      !email.trim() ||
      !password
    ) {
      return res.status(400).json({
        success: false,
        message: 'Email və şifrəni daxil edin.',
      })
    }

    const cleanEmail = email.trim().toLowerCase()

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

    if (!emailRegex.test(cleanEmail) || cleanEmail.length > 255) {
      return res.status(400).json({
        success: false,
        message: 'Düzgün email ünvanı daxil edin.',
      })
    }

    if (
      password.length < 8 ||
      Buffer.byteLength(password, 'utf8') > 72
    ) {
      return res.status(401).json({
        success: false,
        message: 'Email və ya şifrə yanlışdır.',
      })
    }

    const result = await pool.query(
      `SELECT id, name, email, password_hash, role, created_at
       FROM users
       WHERE email = $1`,
      [cleanEmail]
    )

    if (result.rows.length === 0) {
      return res.status(401).json({
        success: false,
        message: 'Email və ya şifrə yanlışdır.',
      })
    }

    const user = result.rows[0]

    const isPasswordValid = await bcrypt.compare(
      password,
      user.password_hash
    )

    if (!isPasswordValid) {
      return res.status(401).json({
        success: false,
        message: 'Email və ya şifrə yanlışdır.',
      })
    }

    if (!process.env.JWT_SECRET) {
      throw new Error('JWT_SECRET is missing')
    }

    const token = jwt.sign(
      {
        id: user.id,
        role: user.role,
      },
      process.env.JWT_SECRET,
      {
        algorithm: 'HS256',
        expiresIn: process.env.JWT_EXPIRES_IN || '1d',
      }
    )

    return res.status(200).json({
      success: true,
      message: 'Hesabınıza uğurla daxil oldunuz.',
      token,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
        created_at: user.created_at,
      },
    })
  } catch (error) {
    console.error('Login error:', error.code || error.name)

    return res.status(500).json({
      success: false,
      message: 'Server xətası baş verdi.',
    })
  }
})

// ==========================================
// ME — CARİ İSTİFADƏÇİNİN MƏLUMATLARI
// ==========================================

router.get('/me', authenticate, (req, res) => {
  return res.status(200).json({
    success: true,
    user: req.user,
  })
})

// ==========================================
// ADMIN CHECK — ADMIN SƏLAHİYYƏTİNİN TESTİ
// ==========================================

router.get(
  '/admin-check',
  authenticate,
  requireAdmin,
  (req, res) => {
    return res.status(200).json({
      success: true,
      message: 'Admin girişinə icazə verildi.',
      user: req.user,
    })
  }
)

module.exports = router
