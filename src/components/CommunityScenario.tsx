import { useState } from "react";
import { useHawa } from "./Provider";
import { communityImpact } from "@/domain/impact";
import { planInputsMatch } from "@/lib/plan-context";
import {
  scenarioCopy,
  pollutionSources,
  type PollutionSource,
} from "@/data/community";

type ScenarioProps = {
  kind: string;
  setKind: (value: string) => void;
  issues: PollutionSource[];
  onToggleSource: (source: PollutionSource, selected: boolean) => void;
};
export function CommunityScenario({
  kind,
  setKind,
  issues,
  onToggleSource,
}: ScenarioProps) {
  const { plan, profile, location, air } = useHawa();
  const labels = scenarioCopy[profile.lang];
  const currentPlan =
    plan && planInputsMatch(plan, profile, location, air) ? plan : null;
  const [count, setCount] = useState(100),
    [adoption, setAdoption] = useState(30);
  const valid = Number.isInteger(count) && count >= 1 && count <= 10000;
  const kg = valid
    ? communityImpact(currentPlan?.impact.co2KgDay ?? 0, count, adoption)
    : 0;
  return (
    <section className="panel">
      <div className="form-grid">
        <label>
          {labels.kind}
          <select value={kind} onChange={(e) => setKind(e.target.value)}>
            <option value="Neighbourhood">{labels.neighbourhood}</option>
            <option value="School">{labels.school}</option>
            <option value="Apartment society">{labels.apartment}</option>
          </select>
        </label>
        <label>
          {labels.households}
          <input
            type="number"
            min={1}
            max={10000}
            step={1}
            value={count}
            onChange={(e) => setCount(Number(e.target.value))}
          />
        </label>
        <label>
          {labels.participation}: {adoption}%
          <input
            type="range"
            min={0}
            max={100}
            value={adoption}
            onChange={(e) => setAdoption(Number(e.target.value))}
          />
        </label>
      </div>
      {!valid && <p role="status">Enter 1–10,000 households.</p>}
      <fieldset>
        <legend>{labels.sources}</legend>
        {pollutionSources.map((source) => (
          <label className="check" key={source.id}>
            <input
              type="checkbox"
              checked={issues.includes(source)}
              onChange={(event) => onToggleSource(source, event.target.checked)}
            />
            {source[profile.lang].label}
          </label>
        ))}
      </fieldset>
      <h2>{labels.projection}</h2>
      <p>
        {communitySummary(profile.lang === "hi", !!currentPlan && valid, kg)}
      </p>
      <p className="fine">{labels.assumptions}</p>
    </section>
  );
}
function communitySummary(hi: boolean, ready: boolean, kg: number) {
  if (!ready)
    return hi
      ? "पहले परिवार की योजना बनाएँ।"
      : "Build a household plan first to calculate a community scenario.";
  return hi
    ? `यदि हर सहभागी परिवार वही एक यात्री वाला परिदृश्य दोहराए तो लगभग ${kg.toFixed(1)} kg यात्रा CO₂/सप्ताह की बचत।`
    : `About ${kg.toFixed(1)} kg travel CO₂/week avoided if each participating household repeats the same single-commuter scenario.`;
}
