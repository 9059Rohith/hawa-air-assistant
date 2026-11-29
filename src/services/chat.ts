import { z } from "zod";
import { RequestSchema } from "@/domain/types";
import { knowledge } from "@/data/knowledge";
import { aqi } from "@/domain/aqi";
import { scrubUserText } from "@/lib/guard";
import { prepareChat, citedReply, type ChatReply } from "@/lib/chat-guidance";
import { language } from "./llm";

export const ChatRequestSchema = RequestSchema.omit({ localAir: true })
  .extend({
    message: z.string().min(1).max(800),
    messages: z
      .array(
        z
          .object({
            role: z.enum(["user", "assistant"]),
            content: z.string().max(800),
          })
          .strict(),
      )
      .max(10)
      .optional(),
    actionIds: z.array(z.string().max(80)).max(10).optional(),
  })
  .strict();

type ChatRequest = z.infer<typeof ChatRequestSchema>;

function modelContext(input: ChatRequest) {
  return {
    tier: input.manualPm === undefined ? "Unknown" : aqi(input.manualPm).label,
    reading: input.manualPm,
    planActions: (input.actionIds ?? []).filter((id) =>
      knowledge.some((a) => a.id === id),
    ),
    history: input.messages?.map((m) => ({
      ...m,
      content: scrubUserText(m.content),
    })),
    forecast:
      "Do not claim future air is safe. Only the supplied reading is available.",
  };
}

export async function answerChat(
  input: ChatRequest,
  signal: AbortSignal,
): Promise<ChatReply> {
  const guidance = prepareChat(input.message, input.profile);
  if ("reply" in guidance) return guidance.reply;
  const { candidates } = guidance;
  const writing = input.offline
    ? null
    : await language(
        candidates,
        input.profile,
        input.message,
        modelContext(input),
        signal,
      );
  return citedReply(candidates, input.profile.lang, writing?.actions);
}
