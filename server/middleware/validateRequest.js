function validateRequest(req, res, next) {
  const { code, language, mode } = req.body;

  if (!code || !language || !mode) {
    return res.status(400).json({ error: "code, language and mode are required" });
  }

  if (mode !== "strict" && mode !== "gentle") {
    return res.status(400).json({ error: "mode must be strict or gentle" });
  }

  if (code.trim().length === 0) {
    return res.status(400).json({ error: "code cannot be empty" });
  }

  next();
}

module.exports = validateRequest;