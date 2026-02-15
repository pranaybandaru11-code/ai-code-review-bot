const express = require("express");
const router = express.Router();
const validateRequest = require("../middleware/validateRequest");
const { streamCodeReview } = require("../services/aiService");

router.post("/review", validateRequest, async (req, res) => {
  const { code, language, mode } = req.body;

  try {
    await streamCodeReview(code, language, mode, res);
  } catch (error) {
    console.error("Error:", error.message);
    if (!res.headersSent) {
      res.status(500).json({ error: error.message || "Something went wrong" });
    } else {
      res.end();
    }
  }
});

module.exports = router;