import { Request, Response } from "express";
import {
  getAllPosts,
  getPostsByUsername,
  createPost,
  updatePost,
} from "../models/posts.model";
import { AuthRequest } from "../middlewares/auth.middleware";

export async function listPosts(req: Request, res: Response) {
  const limit = Number(req.query.limit) || 10;
  const offset = Number(req.query.offset) || 0;

  const posts = await getAllPosts(limit, offset);
  res.json({ ok: true, data: posts });
}

export async function listPostsByUser(req: Request, res: Response) {
  const { username } = req.params;
  const posts = await getPostsByUsername(username);
  res.json({ ok: true, data: posts });
}

export async function createNewPost(req: AuthRequest, res: Response) {
  const { content } = req.body;
  if (!content)
    return res.status(400).json({ ok: false, message: "Missing content" });

  const post = await createPost(req.user!.id, content);
  res.status(201).json({ ok: true, data: post });
}

export async function editPost(req: AuthRequest, res: Response) {
  const postId = Number(req.params.id);
  const { content } = req.body;

  if (!content)
    return res.status(400).json({ ok: false, message: "Missing content" });

  const post = await updatePost(postId, req.user!.id, content);
  if (!post)
    return res.status(404).json({ ok: false, message: "Post not found" });

  res.json({ ok: true, data: post });
}
