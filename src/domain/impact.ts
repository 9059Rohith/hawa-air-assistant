import type { Action, Profile, Impact } from "./types";
import { transportFactor } from "./emissions";
export function purifierSize(area: number, height = 2.7) {
  if (
    !Number.isFinite(area) ||
    area <= 0 ||
    !Number.isFinite(height) ||
    height <= 0
  )
    throw new RangeError("Room dimensions must be positive");
  return {
    min: Math.round(area * height * 4),
    max: Math.round(area * height * 5),
    volume: area * height,
  };
}
/** Ambient-only steady-state illustration, excludes cooking particles and gases. */
export function exposure(
  pm: number,
  hours: number,
  infiltration: number,
  cadr: number,
  volume: number,
  mask = 1,
  activity = 1,
) {
  if (
    [pm, hours, infiltration, cadr, volume, mask, activity].some(
      (n) => !Number.isFinite(n),
    ) ||
    pm < 0 ||
    hours < 0 ||
    hours > 24 ||
    infiltration < 0 ||
    infiltration > 1 ||
    cadr < 0 ||
    volume <= 0 ||
    mask < 0 ||
    mask > 1 ||
    activity < 1 ||
    activity > 3
  )
    throw new RangeError("Invalid exposure scenario");
  const indoor = pm * infiltration * (0.5 / (0.5 + cadr / volume));
  return pm * hours * mask * activity + indoor * (24 - hours);
}
type SelectedEffects = ReadonlySet<Action["effect"]>;

function travelSavings(profile: Profile, effects: SelectedEffects) {
  const { value, perPerson } = transportFactor(profile);
  const alternatives = [perPerson];
  if (effects.has("transit") && profile.transit)
    alternatives.push(transportFactor({ ...profile, mode: "bus" }).perPerson);
  if (effects.has("carpool") && profile.mode === "car")
    alternatives.push(value / Math.max(profile.occupancy, 2));
  const travelFraction = effects.has("remote") ? (7 - profile.wfhDays) / 7 : 1;
  return profile.km * (perPerson - Math.min(...alternatives) * travelFraction);
}

/** Apply each effect once and recompute the combined concentration-time scenario. */
export function planImpact(
  actions: Pick<Action, "id" | "effect">[],
  profile: Profile,
  pm: number,
): Impact {
  const effects = new Set(actions.map((action) => action.effect));
  const volume = purifierSize(profile.roomArea, profile.ceiling).volume;
  const infiltration = { sealed: 0.3, typical: 0.5, leaky: 0.7 }[
    profile.sealing
  ];
  const activity = { rest: 1, walking: 1.5, running: 3 }[profile.activity];
  const current = {
    outdoorHours: profile.outdoorHours,
    cadr: profile.purifier ? profile.cadr : 0,
    mask: { none: 1, cloth: 0.9, surgical: 0.7, n95: 0.2 }[profile.mask],
  };
  const selected = {
    outdoorHours: effects.has("indoor")
      ? Math.max(0, current.outdoorHours - 1)
      : current.outdoorHours,
    cadr: effects.has("filter")
      ? Math.max(current.cadr, volume * 4)
      : current.cadr,
    mask: effects.has("mask") ? Math.min(current.mask, 0.2) : current.mask,
  };
  function exposureFor(scenario: typeof current, activityMultiplier: number) {
    return exposure(
      pm,
      scenario.outdoorHours,
      infiltration,
      scenario.cadr,
      volume,
      scenario.mask,
      activityMultiplier,
    );
  }
  const baseline = exposureFor(current, activity);
  const after = exposureFor(selected, activity);
  return {
    baseline,
    after,
    percent: baseline === 0 ? 0 : ((baseline - after) / baseline) * 100,
    co2KgDay: travelSavings(profile, effects),
    // The communication aid uses unweighted concentration-time for both scenarios.
    cigaretteEq: (exposureFor(current, 1) - exposureFor(selected, 1)) / 24 / 22,
    selected: [...new Set(actions.map((action) => action.id))],
  };
}
export function communityImpact(
  kg: number,
  households: number,
  adoption: number,
) {
  if (
    ![kg, households, adoption].every(Number.isFinite) ||
    kg < 0 ||
    households < 0 ||
    !Number.isInteger(households) ||
    adoption < 0 ||
    adoption > 100
  )
    throw new RangeError("Invalid community scenario");
  return (kg * 7 * households * adoption) / 100;
}
