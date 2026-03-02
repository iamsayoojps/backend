import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import authRoutes from "./routes/authRoutes";
import { authMiddleware, adminMiddleware } from "./middleware/authMiddleware";
import loginLogsRouter from "./routes/loginLogs";
import productRoutes from "./routes/productRoutes";

const app = express();

app.use(
  cors({
    origin: (process.env.CORS_ORIGIN || "http://localhost:5173").split(","),
    credentials: true,
  })
);
app.use(express.json());
app.use(cookieParser());
app.use("/api/auth", authRoutes);
app.use("/api/login-logs", loginLogsRouter);
app.use("/api/products", productRoutes);

// simple check
app.get("/", (_req, res) => {
  res.json({ status: "ok", time: new Date().toISOString() });
});

// protected route (only logged-in users)
app.get("/api/protected", authMiddleware, (req, res) => {
  res.json({ message: "You are logged in!", user: (req as any).user });
});

// admin-only route
app.get("/api/admin", authMiddleware, adminMiddleware, (req, res) => {
  res.json({ message: "Welcome Admin!", user: (req as any).user });
});

export default app;
