require("dotenv").config();
const express = require("express");
const cors = require("cors");
const reviewRoutes = require("./routes/review");

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors({ origin: "http://localhost:5173" }));
app.use(express.json());

app.use("/api", reviewRoutes);

app.get("/", (req, res) => {
  res.send("Server is running 🚀");
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
  console.log(`Groq Key loaded: ${process.env.GROQ_API_KEY ? "YES ✓" : "NO ✗"}`);
});