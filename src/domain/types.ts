import { z } from "zod";
import { ProfileSchema } from "./profile";
export { ProfileSchema, type Profile } from "./profile";

export const LocationSchema = z
  .object({
    name: z.string().min(1).max(100),
    lat: z.number().min(-90).max(90),
    lon: z.number().min(-180).max(180),
  })
  .strict();
export type Location = z.infer<typeof LocationSchema>;
export const AirSchema = z.object({
  pm25: z.number().min(0).max(10000),
  hourly: z.array(z.object({ time: z.string(), pm25: z.number().min(0) })),
  fetchedAt: z.string(),
  observedAt: z.string(),
  source: z.enum(["open-meteo", "open-meteo-browser", "manual", "demo"]),
  stale: z.boolean(),
  timezone: z.string(),
});
export type Air = z.infer<typeof AirSchema>;
const boundedSnapshot = AirSchema.extend({
  fetchedAt: z.string().datetime(),
  observedAt: z.string().min(1).max(40),
  timezone: z.string().min(1).max(80),
  hourly: z
    .array(
      z
        .object({
          time: z.string().max(40),
          pm25: z.number().min(0).max(10000),
        })
        .strict(),
    )
    .max(48),
}).strict();

export const RequestSchema = z
  .object({
    profile: ProfileSchema,
    location: LocationSchema,
    manualPm: z.number().min(0).max(1000).optional(),
    offline: z.boolean().optional(),
    localAir: boundedSnapshot
      .extend({
        source: z.enum(["manual", "demo"]),
        pm25: z.number().min(0).max(1000),
        observedAt: z.string().datetime(),
      })
      .refine((air) => air.source === "demo" || air.hourly.length === 0, {
        message: "A manual measurement cannot supply a forecast.",
      })
      .optional(),
    browserAir: z
      .object({
        location: LocationSchema,
        air: boundedSnapshot.extend({
          source: z.literal("open-meteo-browser"),
        }),
      })
      .strict()
      .optional(),
  })
  .strict();

export type PlanRequest = z.infer<typeof RequestSchema>;

export const ActionSchema = z.object({
  id: z.string(),
  category: z.enum([
    "Routine",
    "Indoor air",
    "Transport",
    "Cooking & heating",
    "Community",
    "Health",
  ]),
  title: z.string(),
  summary: z.string(),
  steps: z.array(z.string()).min(1),
  caveats: z.array(z.string()).min(1),
  tags: z.array(z.string()).min(1),
  whoFor: z.array(z.string()).min(1),
  minutes: z.number().int().min(1).max(60),
  hi: z.object({
    title: z.string(),
    summary: z.string(),
    steps: z.array(z.string()).min(1),
    caveats: z.array(z.string()).min(1),
  }),
  cost: z.enum(["free", "low", "medium"]),
  effort: z.number().min(1).max(3),
  group: z.string(),
  effect: z.enum([
    "none",
    "indoor",
    "filter",
    "mask",
    "transit",
    "carpool",
    "remote",
  ]),
  condition: z.enum([
    "always",
    "smog",
    "coal",
    "biomass",
    "car",
    "filter",
    "exercise",
    "risk",
  ]),
  sources: z.array(z.string()).min(1),
});
export type Action = z.infer<typeof ActionSchema>;
const ImpactSchema = z.object({
  baseline: z.number().nonnegative(),
  after: z.number().nonnegative(),
  percent: z.number().min(0).max(100),
  co2KgDay: z.number().nonnegative(),
  cigaretteEq: z.number().nonnegative(),
  selected: z.array(z.string()).max(10),
});
export type Impact = z.infer<typeof ImpactSchema>;
/** Validate an untrusted HTTP plan before it can enter the rendered workspace. */
export const PlanSchema = z.object({
  headline: z.string().min(1).max(500),
  summary: z.string().min(1).max(2000),
  actions: z
    .array(ActionSchema.extend({ why: z.string().max(2000) }))
    .min(1)
    .max(10),
  generatedBy: z.enum(["llm", "rules"]),
  air: AirSchema,
  profile: ProfileSchema,
  location: LocationSchema,
  impact: ImpactSchema,
  createdAt: z.string().datetime(),
});

export type Plan = z.infer<typeof PlanSchema>;
