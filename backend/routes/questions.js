const express = require("express");
const pool = require("../db");
const {
  authenticate,
} = require("../middleware/authMiddleware");

const router = express.Router();

const questionSelect = `
  SELECT
    q.*,
    c.name AS category_name,
    c.slug AS category_slug,
    u.name AS author_name,
    (
      SELECT COUNT(*)::int
      FROM answers a
      WHERE a.question_id = q.id
    ) AS answers_count
  FROM questions q
  JOIN categories c ON q.category_id = c.id
  LEFT JOIN users u ON q.author_id = u.id
`;

function validId(id) {
  return (
    (typeof id === "number" || typeof id === "string") &&
    /^[1-9][0-9]*$/.test(String(id)) &&
    Number.isSafeInteger(Number(id)) &&
    Number(id) <= 2147483647
  );
}

function validateQuestion(body) {
  const { title, content, category_id } = body;

  if (
    typeof title !== "string" ||
    !title.trim() ||
    title.trim().length > 200 ||
    typeof content !== "string" ||
    !content.trim() ||
    content.trim().length > 20000 ||
    !validId(category_id)
  ) {
    return null;
  }

  return {
    title: title.trim(),
    content: content.trim(),
    category_id: Number(category_id),
  };
}

function handleError(res, error) {
  console.error("Questions API error:", error);

  if (error.code === "23503") {
    return res.status(409).json({
      success: false,
      message: "Əlaqəli məlumat mövcud deyil və ya məhdudiyyət var.",
    });
  }

  return res.status(500).json({
    success: false,
    message: "Server xətası baş verdi.",
  });
}

// GET — Bütün sualları göstərmək
router.get("/", async (req, res) => {
  try {
    const result = await pool.query(`
      ${questionSelect}
      ORDER BY q.created_at DESC, q.id DESC
    `);

    res.json({
      success: true,
      questions: result.rows,
      total: result.rows.length,
    });
  } catch (error) {
    handleError(res, error);
  }
});

// GET — Bir sualı göstərmək
router.get("/:id", async (req, res) => {
  try {
    if (!validId(req.params.id)) {
      return res.status(400).json({
        success: false,
        message: "Sual ID-si düzgün deyil.",
      });
    }

    const result = await pool.query(
      `
      ${questionSelect}
      WHERE q.id = $1
      `,
      [Number(req.params.id)]
    );

    if (!result.rows.length) {
      return res.status(404).json({
        success: false,
        message: "Sual tapılmadı.",
      });
    }

    res.json({
      success: true,
      question: result.rows[0],
    });
  } catch (error) {
    handleError(res, error);
  }
});

// POST — Yeni sual yaratmaq
router.post("/", authenticate, async (req, res) => {
  try {
    const question = validateQuestion(req.body || {});

    if (!question) {
      return res.status(400).json({
        success: false,
        message: "Sual məlumatlarını düzgün daxil edin.",
      });
    }

    const result = await pool.query(
      `
      INSERT INTO questions (
        title,
        content,
        category_id,
        author_id
      )
      VALUES ($1, $2, $3, $4)
      RETURNING *
      `,
      [
        question.title,
        question.content,
        question.category_id,
        req.user.id,
      ]
    );

    res.status(201).json({
      success: true,
      message: "Sual uğurla yaradıldı.",
      question: result.rows[0],
    });
  } catch (error) {
    handleError(res, error);
  }
});

// PUT — Sualı redaktə etmək
router.put("/:id", authenticate, async (req, res) => {
  try {
    if (!validId(req.params.id)) {
      return res.status(400).json({
        success: false,
        message: "Sual ID-si düzgün deyil.",
      });
    }

    const question = validateQuestion(req.body || {});

    if (!question) {
      return res.status(400).json({
        success: false,
        message: "Sual məlumatlarını düzgün daxil edin.",
      });
    }

    const id = Number(req.params.id);

    const result = await pool.query(
      `
      UPDATE questions
      SET
        title = $1,
        content = $2,
        category_id = $3,
        updated_at = NOW()
      WHERE id = $4
      AND (author_id = $5 OR $6::boolean)
      RETURNING *
      `,
      [
        question.title,
        question.content,
        question.category_id,
        id,
        req.user.id,
        req.user.role === "admin",
      ]
    );

    if (!result.rows.length) {
      const existing = await pool.query(
        "SELECT id FROM questions WHERE id = $1",
        [id]
      );

      if (!existing.rows.length) {
        return res.status(404).json({
          success: false,
          message: "Sual tapılmadı.",
        });
      }

      return res.status(403).json({
        success: false,
        message: "Bu sualı redaktə etmək üçün səlahiyyətiniz yoxdur.",
      });
    }

    res.json({
      success: true,
      message: "Sual uğurla yeniləndi.",
      question: result.rows[0],
    });
  } catch (error) {
    handleError(res, error);
  }
});

// DELETE — Sualı silmək
router.delete("/:id", authenticate, async (req, res) => {
  try {
    if (!validId(req.params.id)) {
      return res.status(400).json({
        success: false,
        message: "Sual ID-si düzgün deyil.",
      });
    }

    const id = Number(req.params.id);

    const result = await pool.query(
      `
      DELETE FROM questions
      WHERE id = $1
      AND (author_id = $2 OR $3::boolean)
      RETURNING id
      `,
      [
        id,
        req.user.id,
        req.user.role === "admin",
      ]
    );

    if (!result.rows.length) {
      const existing = await pool.query(
        "SELECT id FROM questions WHERE id = $1",
        [id]
      );

      if (!existing.rows.length) {
        return res.status(404).json({
          success: false,
          message: "Sual tapılmadı.",
        });
      }

      return res.status(403).json({
        success: false,
        message: "Bu sualı silmək üçün səlahiyyətiniz yoxdur.",
      });
    }

    res.json({
      success: true,
      message: "Sual uğurla silindi.",
      id: result.rows[0].id,
    });
  } catch (error) {
    handleError(res, error);
  }
});

module.exports = router;