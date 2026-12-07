import * as z from "zod";

export const conversationIdSchema = z.uuid("Invalid conversation ID");

export const updateOptionsSchema = z
  .object({
    optionIds: z.array(z.string()).default([]),
    customInstruction: z.string().trim().max(1000).nullable().default(null),
  })
  .refine((data) => !(data.customInstruction && data.optionIds.length > 0), {
    message: "Use either preset options or a custom instruction, not both",
  });

export type UpdateOptionsInput = z.infer<typeof updateOptionsSchema>;
