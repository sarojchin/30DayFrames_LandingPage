import { z } from "zod";

export const waitlistPayloadSchema = z.object({
  email: z.string().trim().toLowerCase().email(),
  source: z.enum(["hero", "final"]).default("hero"),
});

export type WaitlistPayload = z.infer<typeof waitlistPayloadSchema>;
