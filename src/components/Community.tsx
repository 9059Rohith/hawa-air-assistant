"use client";
import { useState } from "react";
import { pollutionSources, type PollutionSource } from "@/data/community";
import { useHawa } from "./Provider";
import { CommunityScenario } from "./CommunityScenario";
import { ReadAloud } from "./ReadAloud";
import { SharedKit } from "./SharedKit";
export function Community() {
  const { t, profile } = useHawa();
  const [kind, setKind] = useState("Neighbourhood");
  const hi = profile.lang === "hi";
  const [issues, setIssues] = useState<PollutionSource[]>([]);
  const checklist: PollutionSource[] = issues.length
    ? issues
    : [pollutionSources[0]];
  function toggleSource(source: PollutionSource, selected: boolean) {
    setIssues((previous) =>
      selected
        ? [...previous, source]
        : previous.filter((item) => item !== source),
    );
  }
  const days = hi
    ? [
        "हवा का स्रोत तय करें",
        "कचरा न जलाने का संकल्प",
        "फ़िल्टर और साफ कमरे की जाँच",
        "साझा यात्रा की योजना",
        "संवेदनशील पड़ोसियों की मदद",
        "धूल की सुरक्षित रिपोर्ट",
        "सीख और अगले कदम साझा करें",
      ]
    : [
        "Agree a trusted local air-data source",
        "Commit to no waste burning",
        "Check filters and designate a clean-air room",
        "Coordinate safe shared transport",
        "Check on higher-risk neighbours with consent",
        "Report persistent dust through official channels",
        "Review what worked and plan the next week",
      ];
  const notice = hi
    ? `${kind}: इस सप्ताह साफ हवा के छोटे कदम अपनाएँ। कचरा न जलाएँ, इंजन बेवजह चालू न रखें, और स्थानीय हवा के अनुसार गतिविधि बदलें। संवेदनशील पड़ोसियों की मदद उनकी अनुमति से करें।`
    : `${kind}: join our clean-air week. Keep waste out of fires, avoid unnecessary idling, and adjust activities to local air conditions. Check on higher-risk neighbours with their consent.`;
  return (
    <>
      <SharedKit />
      <section className="hero compact">
        <h1>{t.community}</h1>
        <p>
          {hi
            ? "एक घर से पूरे मोहल्ले तक।"
            : "From one household to a whole neighbourhood."}
        </p>
      </section>
      <CommunityScenario
        kind={kind}
        setKind={setKind}
        issues={issues}
        onToggleSource={toggleSource}
      />
      <section className="community-kit">
        <h2>{hi ? "स्थानीय कार्य सूची" : "Local action checklist"}</h2>
        {checklist.map((source) => (
          <label className="check" key={source.id}>
            <input type="checkbox" />
            {source[profile.lang].action}
          </label>
        ))}
        {kind === "School" && (
          <div className="panel">
            <h3>{hi ? "स्कूल किट" : "School clean-air kit"}</h3>
            {(hi
              ? [
                  "हर सुबह स्थानीय हवा की जाँच के लिए जिम्मेदार व्यक्ति तय करें।",
                  "प्रदूषण बढ़ने पर कठिन बाहरी खेल के बदले अंदर की गतिविधि रखें।",
                  "अभिभावकों को स्रोत और समय सहित सूचना दें; स्वास्थ्य विवरण साझा न करें।",
                ]
              : [
                  "Assign a person to check local air guidance each morning.",
                  "Prepare indoor alternatives to strenuous outdoor sport when pollution is high.",
                  "Send parents the source and timestamp; keep individual health information private.",
                ]
            ).map((s) => (
              <label className="check" key={s}>
                <input type="checkbox" />
                {s}
              </label>
            ))}
          </div>
        )}
        <h2>
          {hi
            ? "सात दिन की साफ हवा चुनौती"
            : "Your seven-day clean-air challenge"}
        </h2>
        <ol className="week-list">
          {days.map((day, i) => (
            <li key={day}>
              <strong>0{i + 1}</strong>
              <span>{day}</span>
              <input aria-label={`Complete day ${i + 1}`} type="checkbox" />
            </li>
          ))}
        </ol>
        <CommunityNotice hi={hi} notice={notice} />
        <h2>{hi ? "सुरक्षित शिकायत" : "Report safely"}</h2>
        <p>
          Record the time, location and visible issue without confrontation. Use
          your municipal authority or pollution-control board’s official
          complaint channel. Do not publish neighbours’ personal details. For
          urgent breathing symptoms, seek medical help.
        </p>
        <ReadAloud text={`${notice} ${days.join(". ")}`} />
      </section>
    </>
  );
}

function CommunityNotice({ hi, notice }: { hi: boolean; notice: string }) {
  const { t, setNotice } = useHawa();
  return (
    <div className="panel">
      <h2>
        {hi ? "सूचना-पट / WhatsApp संदेश" : "Notice-board / WhatsApp text"}
      </h2>
      <p>{notice}</p>
      <div className="button-row">
        <button
          onClick={() => {
            void (
              navigator.clipboard?.writeText(notice) ??
              Promise.reject(new Error("Clipboard unavailable"))
            ).then(
              () => setNotice("Community notice copied."),
              () =>
                setNotice(
                  "Clipboard unavailable. Select the notice text to copy it.",
                ),
            );
          }}
        >
          {hi ? "संदेश कॉपी करें" : "Copy notice"}
        </button>
        <button onClick={() => window.print()}>{t.print}</button>
      </div>
    </div>
  );
}
