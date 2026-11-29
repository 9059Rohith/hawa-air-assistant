"use client";
import { useEffect, useState } from "react";
import { actionsById } from "@/data/knowledge";
import { readSharedKit } from "@/lib/share";
export function SharedKit() {
  const [kit, setKit] = useState<ReturnType<typeof readSharedKit>>(null);
  useEffect(() => {
    const read = () => setKit(readSharedKit(location.hash));
    read();
    addEventListener("hashchange", read);
    return () => removeEventListener("hashchange", read);
  }, []);
  if (!kit) return null;
  const hi = kit.lang === "hi";
  return (
    <section className="panel" lang={kit.lang}>
      <h2>{hi ? "साझा साफ हवा के कदम" : "Shared clean-air steps"}</h2>
      <p>
        {hi
          ? "इस लिंक में किसी परिवार की निजी जानकारी नहीं है। अपनी ज़रूरत के अनुसार जाँचें।"
          : "This link contains no household details. Review these actions for your own circumstances."}
      </p>
      <ul>
        {kit.ids.map((id) => {
          const action = actionsById.get(id);
          if (!action) return null;
          return (
            <li key={id}>
              <strong>{hi ? action.hi.title : action.title}</strong>
              <p>{hi ? action.hi.summary : action.summary}</p>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
