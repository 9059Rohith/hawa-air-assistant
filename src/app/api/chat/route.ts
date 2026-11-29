import { answerChat, ChatRequestSchema } from "@/services/chat";
import { readBody } from "@/services/transport";
import { errorResponse } from "@/lib/errors";
import type { ChatReply } from "@/lib/chat-guidance";

export const maxDuration = 40;

export async function POST(request: Request) {
  try {
    const input = await readBody(request, ChatRequestSchema);
    return streamReply(await answerChat(input, request.signal));
  } catch (error) {
    return errorResponse(error);
  }
}

function streamReply(reply: ChatReply) {
  const encoder = new TextEncoder();
  const stream = new ReadableStream({
    start(controller) {
      controller.enqueue(
        encoder.encode(`data: ${JSON.stringify({ mode: reply.mode })}\n\n`),
      );
      for (const part of reply.text.match(/.{1,90}(?:\s|$)|.{1,90}/gs) ?? [])
        controller.enqueue(
          encoder.encode(`data: ${JSON.stringify({ text: part })}\n\n`),
        );
      controller.enqueue(encoder.encode("data: [DONE]\n\n"));
      controller.close();
    },
  });
  return new Response(stream, {
    headers: {
      "Content-Type": "text/event-stream",
      "Cache-Control": "no-store",
      "X-Accel-Buffering": "no",
    },
  });
}
