import express from "express";
import cors from "cors";
import helmet from "helmet";

const app = express();

app.use(helmet());
app.use(
  cors({
    origin: process.env.CORS_ORIGIN,
    credentials: true,
  }),
);
app.use(express.json());

// routes import
import healthRouter from "./routes/healthCheck.route.js";

// routes declaration
app.use("/api/v1/health", healthRouter);

export default app;
