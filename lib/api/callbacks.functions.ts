"use server";

import { z } from "zod";
import { db } from "@/lib/db";
import { callbackRequests } from "@/lib/db/schema";

const callbackRequestSchema = z.object({
  firstName: z.string().trim().min(1, "First name is required").max(80),
  lastName: z.string().trim().min(1, "Last name is required").max(80),
  phone: z.string().trim().min(7, "Enter a valid phone number").max(30),
  email: z.string().trim().email("Enter a valid email address"),
  newsletterOptIn: z.boolean().default(false),
});

export async function createCallbackRequest(args: {
  data: z.infer<typeof callbackRequestSchema>;
}) {
  const data = callbackRequestSchema.parse(args.data);
  const result = await db
    .insert(callbackRequests)
    .values({
      firstName: data.firstName,
      lastName: data.lastName,
      phone: data.phone,
      email: data.email,
      newsletterOptIn: data.newsletterOptIn ? 1 : 0,
    })
    .returning();

  return { success: true, id: result[0]?.id };
}
