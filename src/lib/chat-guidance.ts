import type { Action, Profile } from "@/domain/types";
import { urgent, urgentMessage } from "@/domain/safety";
import type { ChatMode } from "./chat-stream";
import { retrieveGuidance } from "./guidance-retrieval";
export { retrieveGuidance } from "./guidance-retrieval";

export type ChatReply = { mode: ChatMode; text: string };
type Guidance = { reply: ChatReply } | { candidates: Action[] };

/** Resolve urgent or unsupported questions before either chat path can call a model. */
export function prepareChat(message: string, profile: Profile): Guidance {
  if (urgent(message))
    return { reply: { mode: "urgent", text: urgentMessage[profile.lang] } };
  const candidates = retrieveGuidance(message);
  if (candidates.length) return { candidates };
  return {
    reply: {
      mode: "rules",
      text:
        profile.lang === "hi"
          ? "इस सवाल के लिए मेरे स्रोतों में पर्याप्त जानकारी नहीं है। हवा, घर की सफ़ाई, यात्रा या समुदाय के बारे में पूछें।"
          : "I do not have enough grounded information for that question. Ask about air, indoor sources, travel or community actions.",
    },
  };
}

export function citedReply(
  candidates: Action[],
  lang: Profile["lang"],
  explanations?: ReadonlyArray<{ id: string; why: string }>,
): ChatReply {
  const text = candidates
    .map((action) => {
      const summary = lang === "hi" ? action.hi.summary : action.summary;
      const explanation = explanations?.find((entry) => entry.id === action.id);
      return `${explanation?.why ?? summary} [kb:${action.id}]`;
    })
    .join("\n\n");
  return { mode: explanations ? "llm" : "rules", text };
}

export function localChat(message: string, profile: Profile): ChatReply {
  const guidance = prepareChat(message, profile);
  return "reply" in guidance
    ? guidance.reply
    : citedReply(guidance.candidates, profile.lang);
}
