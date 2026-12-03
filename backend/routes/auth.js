
const express = require('express')
const bcrypt = require('bcrypt')
const pool = require('../db')

const router = express.Router()

// REGISTER
router.post('/register', async (req, res) => {
  try {
    const { name, email, password } = req.body || {}

    // Məlumatların yoxlanılması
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

    // Email-in mövcudluğunun yoxlanılması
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

    // Şifrənin hash edilməsi
    const passwordHash = await bcrypt.hash(password, 12)

    // İstifadəçinin database-də yaradılması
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

module.exports = router
