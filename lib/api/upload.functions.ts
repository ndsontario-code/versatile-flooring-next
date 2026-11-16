"use server";

import { z } from "zod";
import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";

const UPLOAD_DIR = path.resolve(process.cwd(), "public/uploads");

const uploadSchema = z.object({
  fileName: z.string(),
  data: z.string(),
});

export async function uploadImage(args: { data: z.infer<typeof uploadSchema> }) {
  const data = uploadSchema.parse(args.data);
  fs.mkdirSync(UPLOAD_DIR, { recursive: true });

  const ext = path.extname(data.fileName) || ".jpg";
  const unique = crypto.randomBytes(8).toString("hex");
  const savedName = `${unique}${ext}`;
  const filePath = path.join(UPLOAD_DIR, savedName);

  const buffer = Buffer.from(data.data, "base64");
  fs.writeFileSync(filePath, buffer);

  return { url: `/uploads/${savedName}` };
}
