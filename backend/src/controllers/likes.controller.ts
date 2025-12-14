import { Response } from "express";
import { AuthRequest } from "../middlewares/auth.middleware";
import { addLike, removeLike } from "../models/likes.model";
import { postExists } from "../models/posts.model";

export async function likePost(req: AuthRequest, res: Response) {
  const postId = Number(req.params.postId);
  if (!(await postExists(postId)))
    return res.status(404).json({ ok: false, message: "Post not found" });

  await addLike(postId, req.user!.id);
  return res.json({ ok: true });
}

export async function unlikePost(req: AuthRequest, res: Response) {
  const postId = Number(req.params.postId);
  if (!(await postExists(postId)))
    return res.status(404).json({ ok: false, message: "Post not found" });

  const removed = await removeLike(postId, req.user!.id);
  if (!removed)
    return res.status(404).json({ ok: false, message: "Like not found" });

  return res.json({ ok: true });
}
