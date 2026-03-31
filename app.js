const express = require("express");
const app = express();

app.get("/", (req, res) => {
  res.send("My Second DevOps Project 🚀");
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});