import express from "express";
import healthRouter from "./routes/health.routes.js";
import usersRouter from "./routes/users.routes.js";

const app = express();

const PORT = 3000;

app.use(express.json());
app.use("/api/health", healthRouter);
app.use("/api/users", usersRouter);

app.get("/api", (req, res) => {
  res.json({
    message: "API is working! on dev container",
  });
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
