import { z } from "zod";

export const audienceSchema = z.enum(["partner", "family", "friend"]);

export const cakeSchema = z.enum(["chocolate", "strawberry", "vanilla"]);

export const photoSchema = z.object({
  path: z.string().min(1),
  caption: z.string().max(60),
});

export const surpriseSchema = z.object({
  template: z.literal("birthday-candles").default("birthday-candles"),
  audience: audienceSchema,
  relation: z.string().trim().min(1).max(40),
  recipientName: z.string().trim().min(1).max(30),
  senderName: z.string().trim().min(1).max(30),
  age: z.number().int().min(1).max(120).optional(),
  cake: cakeSchema,
  balloons: z.array(z.string().trim().min(1).max(120)).min(1).max(6),
  photos: z.array(photoSchema).max(5),
  letter: z.string().max(1200),
});

export type SurpriseData = z.infer<typeof surpriseSchema>;

