import { z } from "zod";
import { profileChoices, profileRanges } from "./profile-options";

function numberInRange(key: keyof typeof profileRanges, schema = z.number()) {
  const { min, max } = profileRanges[key];
  return schema.min(min).max(max);
}

export const ProfileSchema = z
  .object({
    adults: numberInRange("adults", z.number().int()),
    children: numberInRange("children", z.number().int()),
    childAges: z.array(z.number().int().min(0).max(17)).max(15).default([]),
    elders: numberInRange("elders", z.number().int()),
    higherRisk: z.boolean(),
    pregnant: z.boolean(),
    pets: z.boolean(),
    sealing: z.enum(profileChoices.sealing),
    dwelling: z.enum(profileChoices.dwelling).default("apartment"),
    floor: numberInRange("floor", z.number().int()).default(1),
    ceiling: numberInRange("ceiling").default(2.7),
    ventilation: z.enum(profileChoices.ventilation).default("windows"),
    roomArea: numberInRange("roomArea"),
    purifier: z.boolean(),
    cadr: numberInRange("cadr"),
    exhaust: z.boolean(),
    cooking: z.enum(profileChoices.cooking),
    heating: z.enum(profileChoices.heating),
    cookingHours: numberInRange("cookingHours").default(1),
    heatingHours: numberInRange("heatingHours").default(0),
    mode: z.enum(profileChoices.mode),
    vehicleFuel: z.enum(profileChoices.vehicleFuel).default("petrol"),
    km: numberInRange("km"),
    occupancy: numberInRange("occupancy", z.number().int()),
    transit: z.boolean(),
    schoolRun: z.boolean(),
    outdoorHours: numberInRange("outdoorHours"),
    exercise: z.boolean(),
    activity: z.enum(profileChoices.activity).default("rest"),
    mask: z.enum(profileChoices.mask).default("none"),
    timeMinutes: numberInRange("timeMinutes", z.number().int()).default(30),
    wfhDays: numberInRange("wfhDays", z.number().int()),
    budget: z.enum(profileChoices.budget),
    lang: z.enum(profileChoices.lang),
    simple: z.boolean(),
  })
  .strict()
  .refine((profile) => profile.childAges.length <= profile.children, {
    path: ["childAges"],
    message: "More ages than children were entered.",
  });
export type Profile = z.infer<typeof ProfileSchema>;
