import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

import { runMinervaGemini, type MinervaServerResult } from "./minerva.server";

const minervaInputSchema = z.object({
  message: z.string().trim().min(1, "Escribe tu pregunta").max(1000),
  history: z
    .array(
      z.object({
        role: z.enum(["user", "assistant"]),
        text: z.string().max(1500),
      }),
    )
    .max(12)
    .optional(),
});

export const askMinerva = createServerFn({ method: "POST" })
  .inputValidator((data: unknown) => minervaInputSchema.parse(data))
  .handler(async ({ data }): Promise<MinervaServerResult> => {
    return runMinervaGemini(data.message, data.history ?? []);
  });