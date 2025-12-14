import { Router } from "express";
import {
  listPosts,
  listPostsByUser,
  createNewPost,
  editPost,
} from "../controllers/posts.controller";
import { authMiddleware } from "../middlewares/auth.middleware";

const router = Router();

router.get("/", listPosts);
router.get("/:username", listPostsByUser);
router.post("/posts", authMiddleware, createNewPost);
router.patch("/posts/:id", authMiddleware, editPost);

export default router;
