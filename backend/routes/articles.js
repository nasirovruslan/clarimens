const express = require("express");
const pool = require("../db");

const {
  authenticate,
  requireAdmin,
} = require("../middleware/authMiddleware");

const router = express.Router();

const articleSelect = `
  SELECT
    a.*,
    c.name AS category_name,
    c.name_en AS category_name_en,
    c.name_ru AS category_name_ru,
    c.slug AS category_slug,
    u.name AS author_name
  FROM articles a
  JOIN categories c ON a.category_id = c.id
  LEFT JOIN users u ON a.author_id = u.id
`;

function validId(id) {
  return Number.isSafeInteger(Number(id)) && Number(id) > 0;
}

function validateArticle(body) {
  const {
    title,
    slug,
    summary,
    content,
    category_id,
    image_url,
    is_published,
    title_en,
    title_ru,
    summary_en,
    summary_ru,
    content_en,
    content_ru,
  } = body;

  if (
    typeof title !== "string" ||
    !title.trim() ||
    title.trim().length > 200 ||
    typeof slug !== "string" ||
    slug.length > 220 ||
    !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug) ||
    typeof summary !== "string" ||
    !summary.trim() ||
    typeof content !== "string" ||
    !content.trim() ||
    !validId(category_id) ||
    typeof is_published !== "boolean"
  ) {
    return null;
  }

  const translationFields = [
    title_en,
    title_ru,
    summary_en,
    summary_ru,
    content_en,
    content_ru,
  ];

  if (
    translationFields.some(
      (value) => value != null && typeof value !== "string"
    )
  ) {
    return null;
  }

  if (
    (title_en && title_en.trim().length > 200) ||
    (title_ru && title_ru.trim().length > 200)
  ) {
    return null;
  }

  if (
    image_url != null &&
    typeof image_url !== "string"
  ) {
    return null;
  }

  if (image_url && image_url.trim()) {
    try {
      const url = new URL(image_url.trim());

      if (!["http:", "https:"].includes(url.protocol)) {
        return null;
      }
    } catch {
      return null;
    }
  }

  return {
    title: title.trim(),
    slug,
    summary: summary.trim(),
    content: content.trim(),
    category_id: Number(category_id),
    image_url: image_url?.trim() || null,
    is_published,

    title_en: title_en?.trim() || null,
    title_ru: title_ru?.trim() || null,
    summary_en: summary_en?.trim() || null,
    summary_ru: summary_ru?.trim() || null,
    content_en: content_en?.trim() || null,
    content_ru: content_ru?.trim() || null,
  };
}

function handleError(res, error) {
  console.error(
    "Articles API error:",
    error.code || error.name
  );

  if (error.code === "23505") {
    return res.status(409).json({
      success: false,
      message: "Bu slug artıq istifadə olunur.",
    });
  }

  if (error.code === "23503") {
    return res.status(409).json({
      success: false,
      message: "Əlaqəli məlumatlarla bağlı məhdudiyyət mövcuddur.",
    });
  }

  return res.status(500).json({
    success: false,
    message: "Server xətası baş verdi.",
  });
}

// ==========================================
// GET — YAYIMLANMIŞ MƏQALƏLƏR
// ==========================================

router.get("/", async (req, res) => {
  try {
    const result = await pool.query(`
      ${articleSelect}
      WHERE a.is_published = TRUE
      ORDER BY a.created_at DESC, a.id DESC
    `);

    res.json({
      success: true,
      articles: result.rows,
      total: result.rows.length,
    });
  } catch (error) {
    handleError(res, error);
  }
});

// ==========================================
// GET — ADMIN ÜÇÜN BÜTÜN MƏQALƏLƏR
// ==========================================

router.get(
  "/admin",
  authenticate,
  requireAdmin,
  async (req, res) => {
    try {
      const result = await pool.query(`
        ${articleSelect}
        ORDER BY a.created_at DESC, a.id DESC
      `);

      res.json({
        success: true,
        articles: result.rows,
        total: result.rows.length,
      });
    } catch (error) {
      handleError(res, error);
    }
  }
);

// ==========================================
// GET — SLUG VASİTƏSİLƏ BİR MƏQALƏ
// ==========================================

router.get("/:slug", async (req, res) => {
  try {
    const result = await pool.query(
      `
      ${articleSelect}
      WHERE a.slug = $1
      AND a.is_published = TRUE
      `,
      [req.params.slug]
    );

    if (!result.rows.length) {
      return res.status(404).json({
        success: false,
        message: "Məqalə tapılmadı.",
      });
    }

    res.json({
      success: true,
      article: result.rows[0],
    });
  } catch (error) {
    handleError(res, error);
  }
});

// ==========================================
// POST — YENİ MƏQALƏ YARATMAQ
// ==========================================

router.post(
  "/",
  authenticate,
  requireAdmin,
  async (req, res) => {
    try {
      const article = validateArticle(req.body || {});

      if (!article || article.slug === "admin") {
        return res.status(400).json({
          success: false,
          message: "Məqalə məlumatlarını düzgün daxil edin.",
        });
      }

      const result = await pool.query(
        `
        INSERT INTO articles (
          title,
          slug,
          summary,
          content,
          category_id,
          author_id,
          image_url,
          is_published,
          title_en,
          title_ru,
          summary_en,
          summary_ru,
          content_en,
          content_ru
        )
        VALUES (
          $1, $2, $3, $4, $5, $6, $7,
          $8, $9, $10, $11, $12, $13, $14
        )
        RETURNING *
        `,
        [
          article.title,
          article.slug,
          article.summary,
          article.content,
          article.category_id,
          req.user.id,
          article.image_url,
          article.is_published,
          article.title_en,
          article.title_ru,
          article.summary_en,
          article.summary_ru,
          article.content_en,
          article.content_ru,
        ]
      );

      res.status(201).json({
        success: true,
        message: "Məqalə uğurla yaradıldı.",
        article: result.rows[0],
      });
    } catch (error) {
      handleError(res, error);
    }
  }
);

// ==========================================
// PUT — MƏQALƏNİ YENİLƏMƏK
// ==========================================

router.put(
  "/:id",
  authenticate,
  requireAdmin,
  async (req, res) => {
    try {
      if (!validId(req.params.id)) {
        return res.status(400).json({
          success: false,
          message: "Məqalə ID-si düzgün deyil.",
        });
      }

      const article = validateArticle(req.body || {});

      if (!article || article.slug === "admin") {
        return res.status(400).json({
          success: false,
          message: "Məqalə məlumatlarını düzgün daxil edin.",
        });
      }

      const result = await pool.query(
        `
        UPDATE articles
        SET
          title = $1,
          slug = $2,
          summary = $3,
          content = $4,
          category_id = $5,
          image_url = $6,
          is_published = $7,

          title_en = CASE
            WHEN $14 THEN $8 ELSE title_en
          END,

          title_ru = CASE
            WHEN $15 THEN $9 ELSE title_ru
          END,

          summary_en = CASE
            WHEN $16 THEN $10 ELSE summary_en
          END,

          summary_ru = CASE
            WHEN $17 THEN $11 ELSE summary_ru
          END,

          content_en = CASE
            WHEN $18 THEN $12 ELSE content_en
          END,

          content_ru = CASE
            WHEN $19 THEN $13 ELSE content_ru
          END,

          updated_at = NOW()

        WHERE id = $20
        RETURNING *
        `,
        [
          article.title,
          article.slug,
          article.summary,
          article.content,
          article.category_id,
          article.image_url,
          article.is_published,

          article.title_en,
          article.title_ru,
          article.summary_en,
          article.summary_ru,
          article.content_en,
          article.content_ru,

          Object.hasOwn(req.body, "title_en"),
          Object.hasOwn(req.body, "title_ru"),
          Object.hasOwn(req.body, "summary_en"),
          Object.hasOwn(req.body, "summary_ru"),
          Object.hasOwn(req.body, "content_en"),
          Object.hasOwn(req.body, "content_ru"),

          Number(req.params.id),
        ]
      );

      if (!result.rows.length) {
        return res.status(404).json({
          success: false,
          message: "Məqalə tapılmadı.",
        });
      }

      res.json({
        success: true,
        message: "Məqalə uğurla yeniləndi.",
        article: result.rows[0],
      });
    } catch (error) {
      handleError(res, error);
    }
  }
);

// ==========================================
// DELETE — MƏQALƏNİ SİLMƏK
// ==========================================

router.delete(
  "/:id",
  authenticate,
  requireAdmin,
  async (req, res) => {
    try {
      if (!validId(req.params.id)) {
        return res.status(400).json({
          success: false,
          message: "Məqalə ID-si düzgün deyil.",
        });
      }

      const result = await pool.query(
        "DELETE FROM articles WHERE id = $1 RETURNING id",
        [Number(req.params.id)]
      );

      if (!result.rows.length) {
        return res.status(404).json({
          success: false,
          message: "Məqalə tapılmadı.",
        });
      }

      res.json({
        success: true,
        message: "Məqalə uğurla silindi.",
        id: result.rows[0].id,
      });
    } catch (error) {
      handleError(res, error);
    }
  }
);

module.exports = router;