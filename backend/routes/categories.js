const express = require('express')
const pool = require('../db')

const {
  authenticate,
  requireAdmin,
} = require('../middleware/authMiddleware')

const router = express.Router()

// ==========================================
// KATEQORİYA MƏLUMATLARININ YOXLanILMASI
// ==========================================

function validateCategory(body) {
  const {
    name,
    slug,
    description,
    name_en,
    name_ru,
    description_en,
    description_ru,
  } = body || {}

  if (
    typeof name !== 'string' ||
    !name.trim() ||
    name.trim().length > 100 ||
    typeof slug !== 'string' ||
    slug.length > 120 ||
    !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)
  ) {
    return null
  }

  const optionalFields = [
    description,
    name_en,
    name_ru,
    description_en,
    description_ru,
  ]

  if (
    optionalFields.some(
      (value) => value != null && typeof value !== 'string'
    )
  ) {
    return null
  }

  if (
    (name_en && name_en.trim().length > 100) ||
    (name_ru && name_ru.trim().length > 100)
  ) {
    return null
  }

  return {
    name: name.trim(),
    slug,
    description: description?.trim() || null,
    name_en: name_en?.trim() || null,
    name_ru: name_ru?.trim() || null,
    description_en: description_en?.trim() || null,
    description_ru: description_ru?.trim() || null,
  }
}

// ==========================================
// GET — KATEQORİYALARIN SİYAHISI
// ==========================================

router.get('/', async (req, res) => {
  try {
    const result = await pool.query(
      `SELECT * FROM categories
       ORDER BY id ASC`
    )

    return res.status(200).json({
      success: true,
      categories: result.rows,
      total: result.rows.length,
    })
  } catch (error) {
    console.error('Get categories error:', error.code || error.name)

    return res.status(500).json({
      success: false,
      message: 'Kateqoriyalar yüklənərkən xəta baş verdi.',
    })
  }
})

// ==========================================
// POST — YENİ KATEQORİYA YARATMAQ
// ==========================================

router.post('/', authenticate, requireAdmin, async (req, res) => {
  try {
    const category = validateCategory(req.body)

    if (!category) {
      return res.status(400).json({
        success: false,
        message: 'Kateqoriya məlumatları düzgün deyil.',
      })
    }

    const result = await pool.query(
      `INSERT INTO categories (
        name,
        slug,
        description,
        name_en,
        name_ru,
        description_en,
        description_ru
      )
      VALUES ($1, $2, $3, $4, $5, $6, $7)
      RETURNING *`,
      [
        category.name,
        category.slug,
        category.description,
        category.name_en,
        category.name_ru,
        category.description_en,
        category.description_ru,
      ]
    )

    return res.status(201).json({
      success: true,
      message: 'Kateqoriya uğurla yaradıldı.',
      category: result.rows[0],
    })
  } catch (error) {
    console.error('Create category error:', error.code || error.name)

    if (error.code === '23505') {
      return res.status(409).json({
        success: false,
        message: 'Bu ad və ya slug artıq mövcuddur.',
      })
    }

    return res.status(500).json({
      success: false,
      message: 'Kateqoriya yaradılarkən xəta baş verdi.',
    })
  }
})

// ==========================================
// PUT — KATEQORİYANIN YENİLƏNMƏSİ
// ==========================================

router.put('/:id', authenticate, requireAdmin, async (req, res) => {
  try {
    const categoryId = Number(req.params.id)

    if (!Number.isSafeInteger(categoryId) || categoryId <= 0) {
      return res.status(400).json({
        success: false,
        message: 'Kateqoriya ID-si yanlışdır.',
      })
    }

    const category = validateCategory(req.body)

    if (!category) {
      return res.status(400).json({
        success: false,
        message: 'Kateqoriya məlumatları düzgün deyil.',
      })
    }

    const result = await pool.query(
      `UPDATE categories
       SET
         name = $1,
         slug = $2,
         description = $3,
         name_en = CASE WHEN $8 THEN $4 ELSE name_en END,
         name_ru = CASE WHEN $9 THEN $5 ELSE name_ru END,
         description_en = CASE WHEN $10 THEN $6 ELSE description_en END,
         description_ru = CASE WHEN $11 THEN $7 ELSE description_ru END,
         updated_at = NOW()
       WHERE id = $12
       RETURNING *`,
      [
        category.name,
        category.slug,
        category.description,
        category.name_en,
        category.name_ru,
        category.description_en,
        category.description_ru,
        Object.hasOwn(req.body, 'name_en'),
        Object.hasOwn(req.body, 'name_ru'),
        Object.hasOwn(req.body, 'description_en'),
        Object.hasOwn(req.body, 'description_ru'),
        categoryId,
      ]
    )

    if (result.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Kateqoriya tapılmadı.',
      })
    }

    return res.status(200).json({
      success: true,
      message: 'Kateqoriya uğurla yeniləndi.',
      category: result.rows[0],
    })
  } catch (error) {
    console.error('Update category error:', error.code || error.name)

    if (error.code === '23505') {
      return res.status(409).json({
        success: false,
        message: 'Bu ad və ya slug artıq mövcuddur.',
      })
    }

    return res.status(500).json({
      success: false,
      message: 'Kateqoriya yenilənərkən xəta baş verdi.',
    })
  }
})

// ==========================================
// DELETE — KATEQORİYANIN SİLİNMƏSİ
// ==========================================

router.delete('/:id', authenticate, requireAdmin, async (req, res) => {
  try {
    const categoryId = Number(req.params.id)

    if (!Number.isSafeInteger(categoryId) || categoryId <= 0) {
      return res.status(400).json({
        success: false,
        message: 'Kateqoriya ID-si yanlışdır.',
      })
    }

    const result = await pool.query(
      `DELETE FROM categories
       WHERE id = $1
       RETURNING id`,
      [categoryId]
    )

    if (result.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Kateqoriya tapılmadı.',
      })
    }

    return res.status(200).json({
      success: true,
      message: 'Kateqoriya uğurla silindi.',
      id: result.rows[0].id,
    })
  } catch (error) {
    console.error('Delete category error:', error.code || error.name)

    if (error.code === '23503' || error.code === '23001') {
      return res.status(409).json({
        success: false,
        message: 'Kateqoriyaya bağlı məlumatlar mövcuddur.',
      })
    }

    return res.status(500).json({
      success: false,
      message: 'Kateqoriya silinərkən xəta baş verdi.',
    })
  }
})

module.exports = router
