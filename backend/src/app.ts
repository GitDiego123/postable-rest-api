import express from "express";
import authRoutes from "./routes/auth.routes";
import postsRoutes from "./routes/posts.routes";
import likesRoutes from "./routes/likes.routes";
import meRoutes from "./routes/me.routes";

const app = express();

// Middlewares globales
app.use(express.json());

// Ruta health check
app.get("/", (_req, res) => {
  res.json({ ok: true, message: "Postable API running" });
});

app.use(authRoutes);
app.use(postsRoutes);
app.use(likesRoutes);
app.use(meRoutes);

export default app;
