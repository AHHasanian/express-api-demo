// const express = require("express");
import express from "express";

const app = express();

const PORT = 3000;

app.use(express.json());

app.get("/api", (req, res) => {
  res.json({
    message: "API is working!",
  });
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
