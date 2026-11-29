import { ActionSchema, type Action } from "@/domain/types";
import { guidanceEntries, type GuidanceEntry } from "./guidance-entries";

function defaultSource(category: Action["category"]) {
  if (category === "Transport") return "climate";
  return category === "Health" ? "smoke" : "epa";
}

function buildAction(entry: GuidanceEntry): Action {
  const { id, category, title, summary, hindiSummary } = entry;
  return ActionSchema.parse({
    id,
    category,
    title,
    summary,
    steps: summary.split(/(?<=[.!?])\s+/).filter(Boolean),
    caveats: [
      category === "Health"
        ? "General protection guidance; follow your clinician's individual advice."
        : "Adapt to local conditions, safe equipment instructions and what your household can afford.",
    ],
    tags: [id, category.toLowerCase()],
    whoFor: [entry.condition ?? "everyone"],
    minutes: entry.minutes ?? (category === "Transport" ? 10 : 5),
    hi: {
      title: hindiSummary.split("।")[0],
      summary: hindiSummary,
      steps: hindiSummary.split("।").filter(Boolean),
      caveats: [
        category === "Health"
          ? "सामान्य सुरक्षा सलाह; अपने डॉक्टर की व्यक्तिगत सलाह मानें।"
          : "स्थानीय स्थिति, उपकरण के सुरक्षित निर्देश और अपने बजट के अनुसार कदम चुनें।",
      ],
    },
    cost: entry.cost ?? "free",
    effort: entry.effort ?? 1,
    group: entry.group ?? id,
    effect: entry.effect ?? "none",
    condition: entry.condition ?? "always",
    sources: [entry.source ?? defaultSource(category)],
  });
}

export const knowledge = guidanceEntries.map(buildAction);
export const actionsById: ReadonlyMap<string, Action> = new Map(
  knowledge.map((action) => [action.id, action]),
);
