import { Router } from "express";
import { authMiddleware } from "../middlewares/auth.middleware";
import { likePost, unlikePost } from "../controllers/likes.controller";

const router = Router();

router.post("/posts/:postId/like", authMiddleware, likePost);
router.delete("/posts/:postId/like", authMiddleware, unlikePost);

export default router;
