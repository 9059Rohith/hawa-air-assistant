import type { Action, Profile } from "./types";
export function selectActions(items: Action[], profile: Profile, pm: number) {
  const match = {
    always: true,
    smog: pm > 35.4,
    coal: profile.heating === "coal_wood" || profile.heating === "kerosene",
    biomass:
      profile.cooking === "biomass" ||
      profile.cooking === "mixed" ||
      profile.cooking === "kerosene",
    car:
      profile.mode === "car" ||
      profile.mode === "ev" ||
      profile.mode === "motorcycle" ||
      profile.mode === "auto",
    filter: profile.purifier || profile.budget === "medium",
    exercise: profile.exercise && pm > 35.4,
    risk:
      profile.higherRisk ||
      profile.children > 0 ||
      profile.elders > 0 ||
      profile.pregnant,
  };
  const budget = { free: 0, low: 1, medium: 2 };
  const groups = new Set<string>();
  return items
    .filter(
      (a) =>
        match[a.condition] &&
        (a.effect !== "transit" || profile.transit) &&
        (a.effect !== "remote" || profile.wfhDays > 0) &&
        (a.effect !== "carpool" || profile.mode === "car") &&
        (a.condition === "coal" || budget[a.cost] <= budget[profile.budget]),
    )
    .sort((a, b) => score(b, profile) - score(a, profile))
    .filter((a) => {
      if (groups.has(a.group)) return false;
      groups.add(a.group);
      return true;
    })
    .slice(0, 10);
}

/** Order matters when an action qualifies for more than one priority. */
function priority(action: Action, profile: Profile) {
  if (action.condition === "coal") return 100;
  if (action.condition === "risk") return 90;
  if (action.condition === "exercise") return 80;
  if (profile.schoolRun && action.id.includes("school")) return 85;
  return action.effect !== "none" ? 70 : 40;
}

function score(action: Action, profile: Profile) {
  const exceedsTimeBudget =
    action.minutes > profile.timeMinutes && action.condition !== "coal";
  return (
    priority(action, profile) - action.effort - (exceedsTimeBudget ? 25 : 0)
  );
}
