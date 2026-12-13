
const express = require('express')
const pool = require('../db')

const {
  authenticate,
  requireAdmin,
} = require('../middleware/authMiddleware')

const router = express.Router()

// ==========================================
// ADMIN — TƏHLÜKƏSİZLİK
// ==========================================

router.use(authenticate, requireAdmin)

// ==========================================
// GET USERS — İSTİFADƏÇİLƏRİN SİYAHISI
// ==========================================

router.get('/users', async (req, res) => {
  try {
    const result = await pool.query(
      `SELECT id, name, email, role, created_at
       FROM users
       ORDER BY created_at DESC`
    )

    return res.status(200).json({
      success: true,
      users: result.rows,
      total: result.rows.length,
    })
  } catch (error) {
    console.error('Get users error:', error.code || error.name)

    return res.status(500).json({
      success: false,
      message: 'İstifadəçilər yüklənərkən xəta baş verdi.',
    })
  }
})

// ==========================================
// GET STATS — ÜMUMİ STATİSTİKA
// ==========================================

router.get('/stats', async (req, res) => {
  try {
    const result = await pool.query(
      `SELECT
        COUNT(*)::int AS total_users,
        COUNT(*) FILTER (
          WHERE role = 'admin'
        )::int AS total_admins,
        COUNT(*) FILTER (
          WHERE role = 'user'
        )::int AS regular_users
       FROM users`
    )

    return res.status(200).json({
      success: true,
      stats: result.rows[0],
    })
  } catch (error) {
    console.error('Admin stats error:', error.code || error.name)

    return res.status(500).json({
      success: false,
      message: 'Statistika yüklənərkən xəta baş verdi.',
    })
  }
})

// ==========================================
// PATCH USER ROLE — ROLUN DƏYİŞDİRİLMƏSİ
// ==========================================

router.patch('/users/:id/role', async (req, res) => {
  try {
    const userId = Number(req.params.id)
    const { role } = req.body || {}

    if (!Number.isSafeInteger(userId) || userId <= 0) {
      return res.status(400).json({
        success: false,
        message: 'İstifadəçi ID-si yanlışdır.',
      })
    }

    if (role !== 'user' && role !== 'admin') {
      return res.status(400).json({
        success: false,
        message: 'Rol yalnız user və ya admin ola bilər.',
      })
    }

    if (userId === Number(req.user.id)) {
      return res.status(403).json({
        success: false,
        message: 'Öz hesabınızın rolunu dəyişə bilməzsiniz.',
      })
    }

    const result = await pool.query(
      `UPDATE users
       SET role = $1
       WHERE id = $2
       RETURNING id, name, email, role, created_at`,
      [role, userId]
    )

    if (result.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'İstifadəçi tapılmadı.',
      })
    }

    return res.status(200).json({
      success: true,
      message: 'İstifadəçinin rolu uğurla dəyişdirildi.',
      user: result.rows[0],
    })
  } catch (error) {
    console.error('Update role error:', error.code || error.name)

    return res.status(500).json({
      success: false,
      message: 'Rol dəyişdirilərkən xəta baş verdi.',
    })
  }
})

// ==========================================
// DELETE USER — İSTİFADƏÇİNİN SİLİNMƏSİ
// ==========================================

router.delete('/users/:id', async (req, res) => {
  try {
    const userId = Number(req.params.id)

    if (!Number.isSafeInteger(userId) || userId <= 0) {
      return res.status(400).json({
        success: false,
        message: 'İstifadəçi ID-si yanlışdır.',
      })
    }

    if (userId === Number(req.user.id)) {
      return res.status(403).json({
        success: false,
        message: 'Öz hesabınızı silə bilməzsiniz.',
      })
    }

    const result = await pool.query(
      `DELETE FROM users
       WHERE id = $1
       RETURNING id`,
      [userId]
    )

    if (result.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'İstifadəçi tapılmadı.',
      })
    }

    return res.status(200).json({
      success: true,
      message: 'İstifadəçi uğurla silindi.',
      id: result.rows[0].id,
    })
  } catch (error) {
    console.error('Delete user error:', error.code || error.name)

    if (error.code === '23503') {
      return res.status(409).json({
        success: false,
        message: 'İstifadəçiyə bağlı məlumatlar mövcuddur.',
      })
    }

    return res.status(500).json({
      success: false,
      message: 'İstifadəçi silinərkən xəta baş verdi.',
    })
  }
})

module.exports = router
