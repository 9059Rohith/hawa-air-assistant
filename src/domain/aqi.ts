/** EPA 2024 PM2.5 breakpoints. Hourly input is an indicative sub-index, not NowCast. */
export const BANDS = [
  { lo: 0, hi: 9, a: 0, b: 50, label: "Good", hiLabel: "अच्छी" },
  { lo: 9.1, hi: 35.4, a: 51, b: 100, label: "Moderate", hiLabel: "मध्यम" },
  {
    lo: 35.5,
    hi: 55.4,
    a: 101,
    b: 150,
    label: "Unhealthy for sensitive groups",
    hiLabel: "संवेदनशील लोगों के लिए खराब",
  },
  { lo: 55.5, hi: 125.4, a: 151, b: 200, label: "Unhealthy", hiLabel: "खराब" },
  {
    lo: 125.5,
    hi: 225.4,
    a: 201,
    b: 300,
    label: "Very unhealthy",
    hiLabel: "बहुत खराब",
  },
  {
    lo: 225.5,
    hi: 325.4,
    a: 301,
    b: 500,
    label: "Hazardous",
    hiLabel: "खतरनाक",
  },
] as const;
function validateConcentration(pm: number) {
  if (!Number.isFinite(pm) || pm < 0)
    throw new RangeError("PM2.5 must be a finite non-negative number");
}

export function aqi(pm: number) {
  validateConcentration(pm);
  const concentration = Math.floor(pm * 10 + 1e-8) / 10;
  const band = BANDS.find((band) => concentration <= band.hi) ?? BANDS[5];
  return {
    value: Math.round(
      ((band.b - band.a) / (band.hi - band.lo)) * (concentration - band.lo) +
        band.a,
    ),
    label: band.label,
    hiLabel: band.hiLabel,
    level: BANDS.indexOf(band),
  };
}
/** CPCB concentration band only; not India's multi-pollutant AQI. */
export function cpcb(pm: number) {
  validateConcentration(pm);
  if (pm <= 30) return "Good";
  if (pm <= 60) return "Satisfactory";
  if (pm <= 90) return "Moderate";
  if (pm <= 120) return "Poor";
  if (pm <= 250) return "Very poor";
  return "Severe";
}

/** Return the earliest supplied window on ties, retaining only the best candidate. */
export function bestWindow(hours: readonly { time: string; pm25: number }[]) {
  let best: { time: string; mean: number } | null = null;
  for (let index = 0; index < hours.length - 1; index++) {
    const hour = hours[index];
    const next = hours[index + 1];
    if (!hour || !next) continue;
    const startHour = Number(hour.time.slice(11, 13));
    if (startHour < 10 || startHour > 16) continue;
    if (Date.parse(next.time) - Date.parse(hour.time) !== 60 * 60 * 1000)
      continue;
    const mean = (hour.pm25 + next.pm25) / 2;
    if (!best || mean < best.mean) best = { time: hour.time, mean };
  }
  return best;
}
