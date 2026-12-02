
const express = require("express");
const cors = require("cors");
require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    status: "success",
    message: "NEXORA AI Server is running!"
  });
});

app.get("/api/health", (req, res) => {
  res.json({
    status: "online",
    app: "NEXORA AI"
  });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, "0.0.0.0", () => {
  console.log("NEXORA AI Server started on port " + PORT);
});
  
