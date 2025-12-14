import { Response } from "express";
import { AuthRequest } from "../middlewares/auth.middleware";
import { findUserById, updateUser, deleteUser } from "../models/users.model";

export async function getMe(req: AuthRequest, res: Response) {
  const user = await findUserById(req.user!.id);
  return res.json({ ok: true, data: user });
}

export async function updateMe(req: AuthRequest, res: Response) {
  const { email, firstName, lastName } = req.body;
  const user = await updateUser(req.user!.id, email, firstName, lastName);
  return res.json({ ok: true, data: user });
}

export async function deleteMe(req: AuthRequest, res: Response) {
  await deleteUser(req.user!.id);
  return res.json({ ok: true });
}
