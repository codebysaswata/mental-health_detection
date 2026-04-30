import express from "express";
import cors from "cors";
import path from "path";
import { fileURLToPath } from "url";
import { authRouter } from "./routes/auth.js";
import { userRouter } from "./routes/user.js";
import { assessmentRouter } from "./routes/assessment.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const app = express();
const PORT = process.env.PORT ?? 3000;

app.use(cors());
app.use(express.json());

// ─── API Routes ───────────────────────────────────────────────────────────────
app.use("/api/auth", authRouter);
app.use("/api/user", userRouter);
app.use("/api/assessment", assessmentRouter);

// ─── Serve Frontend (production build) ───────────────────────────────────────
const distPath = path.resolve(__dirname, "../dist/spa");
app.use(express.static(distPath));

// SPA fallback
app.get(/^(?!\/api).*/, (_req, res) => {
  res.sendFile(path.join(distPath, "index.html"));
});

app.listen(PORT, () => {
  console.log(`✅  CalmPulse server running at http://localhost:${PORT}`);
});

export default app;
