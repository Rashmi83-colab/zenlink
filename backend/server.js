const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

app.post("/profile", (req, res) => {
  const { name, bio, link1, link2, link3 } = req.body;

  if (!name || !bio) {
    return res.status(400).json({ error: "Name and Bio are required" });
  }

  res.json({
    message: "Profile created successfully",
    data: { name, bio, link1, link2, link3 },
  });
});

app.listen(5000, () => {
  console.log("Server running on http://localhost:5000");
});
