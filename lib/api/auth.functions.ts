"use server";

import { cookies } from "next/headers";
import { z } from "zod";

const COOKIE_NAME = "admin_session";

const loginSchema = z.object({ password: z.string() });

export async function login(args: { data: { password: string } }) {
  const { password } = loginSchema.parse(args.data);
  const adminPassword = process.env.ADMIN_PASSWORD || "admin123";
  if (password !== adminPassword) {
    return { success: false };
  }
  const store = await cookies();
  store.set(COOKIE_NAME, "true", {
    httpOnly: true,
    path: "/",
    sameSite: "lax",
    maxAge: 60 * 60 * 8,
  });
  return { success: true };
}

export async function logout() {
  const store = await cookies();
  store.delete(COOKIE_NAME);
  return { success: true };
}

export async function checkAuth() {
  const store = await cookies();
  const token = store.get(COOKIE_NAME)?.value;
  return { authenticated: token === "true" };
}
