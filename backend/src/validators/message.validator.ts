import * as z from "zod";

export const sendMessageSchema = z.object({
  content: z
    .string()
    .trim()
    .min(1, "Message cannot be empty")
    .max(4000, "Message is too long"),
});

export const getMessagesQuerySchema = z.object({
  cursor: z.uuid("Invalid Cursor").optional(),
});

export type SendMessageInput = z.infer<typeof sendMessageSchema>;
