import express from "express";
import cors from "cors";

import dishRoutes from "./routes/dish.routes";

const app = express();

app.use(cors());

app.use(express.json());

app.use("/api/dishes", dishRoutes);

app.get("/health", (_req, res) => {
  res.status(200).json({
    success: true,
    message: "Server is running",
  });
});

export default app;