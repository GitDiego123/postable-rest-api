import { Request, Response } from "express";
import bcrypt from "bcrypt";
import jwt, { SignOptions } from "jsonwebtoken";
import { createUser, findUserByUsername } from "../models/users.model";

export async function signup(req: Request, res: Response) {
  const { username, password, email, firstName, lastName } = req.body;
  if (!username || !password)
    return res.status(400).json({ ok: false, message: "Missing data" });

  const exists = await findUserByUsername(username);
  if (exists)
    return res.status(400).json({ ok: false, message: "User exists" });

  const hashed = await bcrypt.hash(password, 10);
  const user = await createUser(username, hashed, email, firstName, lastName);

  return res.status(201).json({ ok: true, data: user });
}

export async function login(req: Request, res: Response) {
  const { username, password } = req.body;
  if (!username || !password)
    return res.status(400).json({ ok: false, message: "Missing data" });

  const user = await findUserByUsername(username);
  if (!user)
    return res.status(401).json({ ok: false, message: "Invalid credentials" });

  const match = await bcrypt.compare(password, user.password);
  if (!match)
    return res.status(401).json({ ok: false, message: "Invalid credentials" });

 
const jwtSecret = process.env.JWT_SECRET as string;

const expiresIn =
  (process.env.JWT_EXPIRES_IN as SignOptions["expiresIn"]) ?? "1d";

const signOptions: SignOptions = {
  expiresIn,
};


const token = jwt.sign(
  {
    id: user.id,
    username: user.username,
    role: user.role,
  },
  jwtSecret,
  signOptions
);


  return res.json({ ok: true, data: { token } });
}
