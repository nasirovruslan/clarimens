
const jwt = require('jsonwebtoken')
const pool = require('../db')

// ==========================================
// AUTHENTICATION — TOKENİN YOXLANILMASI
// ==========================================

const authenticate = async (req, res, next) => {
  const authHeader = req.headers.authorization

  // Tokenin mövcudluğunun yoxlanılması
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({
      success: false,
      message: 'Davam etmək üçün hesabınıza daxil olun.',
    })
  }

  const token = authHeader.slice(7).trim()

  if (!process.env.JWT_SECRET) {
    return res.status(500).json({
      success: false,
      message: 'Server konfiqurasiyasında xəta var.',
    })
  }

  let decoded

  // Tokenin imzasının və müddətinin yoxlanılması
  try {
    decoded = jwt.verify(token, process.env.JWT_SECRET, {
      algorithms: ['HS256'],
    })
  } catch (error) {
    return res.status(401).json({
      success: false,
      message: 'Sessiyanız etibarsızdır və ya müddəti bitib.',
    })
  }

  // İstifadəçi ID-sinin yoxlanılması
  if (!Number.isInteger(decoded.id) || decoded.id <= 0) {
    return res.status(401).json({
      success: false,
      message: 'Etibarsız giriş məlumatları.',
    })
  }

  try {
    // İstifadəçinin database-də yoxlanılması
    const result = await pool.query(
      `SELECT id, name, email, role, created_at
       FROM users
       WHERE id = $1`,
      [decoded.id]
    )

    if (result.rows.length === 0) {
      return res.status(401).json({
        success: false,
        message: 'İstifadəçi hesabı tapılmadı.',
      })
    }

    // İstifadəçi məlumatlarının sorğuya əlavə edilməsi
    req.user = result.rows[0]

    // Növbəti funksiyaya keçid
    next()
  } catch (error) {
    console.error('Authentication error:', error.code || error.name)

    return res.status(500).json({
      success: false,
      message: 'Server xətası baş verdi.',
    })
  }
}

// ==========================================
// AUTHORIZATION — ADMIN SƏLAHİYYƏTİ
// ==========================================

const requireAdmin = (req, res, next) => {
  if (!req.user) {
    return res.status(401).json({
      success: false,
      message: 'Əvvəlcə hesabınıza daxil olun.',
    })
  }

  if (req.user.role !== 'admin') {
    return res.status(403).json({
      success: false,
      message: 'Bu əməliyyat üçün səlahiyyətiniz yoxdur.',
    })
  }

  next()
}

module.exports = {
  authenticate,
  requireAdmin,
}
