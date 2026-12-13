const express = require("express");
const pool = require("../db");
const { authenticate } = require("../middleware/authMiddleware");

const router = express.Router();

const answerSelect = `
  SELECT
    a.*,
    u.name AS author_name
  FROM answers a
  LEFT JOIN users u ON a.author_id = u.id
`;

function validId(id) {
  return Number.isInteger(Number(id)) &&
    Number(id) > 0 &&
    Number(id) <= 2147483647;
}

function validContent(content) {
  return (
    typeof content === "string" &&
    content.trim().length > 0 &&
    content.trim().length <= 10000
  );
}

function handleError(res, error) {
  console.error("Answers API error:", error);

  if (error.code === "23503") {
    return res.status(409).json({
      success: false,
      message: "Əlaqəli məlumat mövcud deyil.",
    });
  }

  return res.status(500).json({
    success: false,
    message: "Server xətası baş verdi.",
  });
}

// GET — Suala aid bütün cavablar
router.get("/question/:questionId", async (req, res) => {
  try {
    if (!validId(req.params.questionId)) {
      return res.status(400).json({
        success: false,
        message: "Sual ID-si düzgün deyil.",
      });
    }

    const questionId = Number(req.params.questionId);

    const question = await pool.query(
      "SELECT id FROM questions WHERE id = $1",
      [questionId]
    );

    if (!question.rows.length) {
      return res.status(404).json({
        success: false,
        message: "Sual tapılmadı.",
      });
    }

    const result = await pool.query(
      `
      ${answerSelect}
      WHERE a.question_id = $1
      ORDER BY a.created_at ASC, a.id ASC
      `,
      [questionId]
    );

    res.json({
      success: true,
      answers: result.rows,
      total: result.rows.length,
    });
  } catch (error) {
    handleError(res, error);
  }
});

// POST — Yeni cavab yaratmaq
router.post("/", authenticate, async (req, res) => {
  try {
    const { question_id, content } = req.body || {};

    if (!validId(question_id) || !validContent(content)) {
      return res.status(400).json({
        success: false,
        message: "Cavab məlumatlarını düzgün daxil edin.",
      });
    }

    const question = await pool.query(
      "SELECT id FROM questions WHERE id = $1",
      [Number(question_id)]
    );

    if (!question.rows.length) {
      return res.status(404).json({
        success: false,
        message: "Sual tapılmadı.",
      });
    }

    const result = await pool.query(
      `
      INSERT INTO answers (
        question_id,
        author_id,
        content
      )
      VALUES ($1, $2, $3)
      RETURNING *
      `,
      [
        Number(question_id),
        req.user.id,
        content.trim(),
      ]
    );

    res.status(201).json({
      success: true,
      message: "Cavab uğurla yaradıldı.",
      answer: result.rows[0],
    });
  } catch (error) {
    handleError(res, error);
  }
});

// PUT — Cavabı redaktə etmək
router.put("/:id", authenticate, async (req, res) => {
  try {
    const { content } = req.body || {};

    if (!validId(req.params.id) || !validContent(content)) {
      return res.status(400).json({
        success: false,
        message: "Cavab məlumatları düzgün deyil.",
      });
    }

    const id = Number(req.params.id);

    const result = await pool.query(
      `
      UPDATE answers
      SET
        content = $1,
        updated_at = NOW()
      WHERE id = $2
      AND (author_id = $3 OR $4 = 'admin')
      RETURNING *
      `,
      [
        content.trim(),
        id,
        req.user.id,
        req.user.role,
      ]
    );

    if (!result.rows.length) {
      const existing = await pool.query(
        "SELECT id FROM answers WHERE id = $1",
        [id]
      );

      if (!existing.rows.length) {
        return res.status(404).json({
          success: false,
          message: "Cavab tapılmadı.",
        });
      }

      return res.status(403).json({
        success: false,
        message: "Bu cavabı redaktə etmək üçün səlahiyyətiniz yoxdur.",
      });
    }

    res.json({
      success: true,
      message: "Cavab uğurla yeniləndi.",
      answer: result.rows[0],
    });
  } catch (error) {
    handleError(res, error);
  }
});

// DELETE — Cavabı silmək
router.delete("/:id", authenticate, async (req, res) => {
  try {
    if (!validId(req.params.id)) {
      return res.status(400).json({
        success: false,
        message: "Cavab ID-si düzgün deyil.",
      });
    }

    const id = Number(req.params.id);

    const result = await pool.query(
      `
      DELETE FROM answers
      WHERE id = $1
      AND (author_id = $2 OR $3 = 'admin')
      RETURNING id
      `,
      [
        id,
        req.user.id,
        req.user.role,
      ]
    );

    if (!result.rows.length) {
      const existing = await pool.query(
        "SELECT id FROM answers WHERE id = $1",
        [id]
      );

      if (!existing.rows.length) {
        return res.status(404).json({
          success: false,
          message: "Cavab tapılmadı.",
        });
      }

      return res.status(403).json({
        success: false,
        message: "Bu cavabı silmək üçün səlahiyyətiniz yoxdur.",
      });
    }

    res.json({
      success: true,
      message: "Cavab uğurla silindi.",
      id: result.rows[0].id,
    });
  } catch (error) {
    handleError(res, error);
  }
});

module.exports = router;