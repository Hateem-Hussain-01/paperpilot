"use client";

import { useEffect, useMemo, useState } from "react";
import { getExamDate, setExamDate, topicStats } from "@/lib/store";
import { SUBJECTS, QUESTIONS } from "@/lib/questions";
import { Button, Card } from "@/components/Nav";

const ALL_TOPICS = [...new Set(QUESTIONS.map((q) => `${q.subject}::${q.topic}`))].map((k) => {
  const [subject, topic] = k.split("::");
  return { subject, topic };
});

export default function PlannerPage() {
  const [date, setDate] = useState("");
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    setDate(getExamDate());
  }, []);

  const daysLeft = useMemo(() => {
    if (!date) return null;
    const diff = Math.ceil((new Date(date + "T00:00:00").getTime() - Date.now()) / 86400000);
    return diff;
  }, [date]);

  const stats = useMemo(() => topicStats(), [date]);
  const weakFirst = useMemo(() => {
    const weak = stats.map((s) => `${s.subject}::${s.topic}`);
    const ordered = [...ALL_TOPICS].sort((a, b) => {
      const ai = weak.indexOf(`${a.subject}::${a.topic}`);
      const bi = weak.indexOf(`${b.subject}::${b.topic}`);
      return (ai === -1 ? 99 : ai) - (bi === -1 ? 99 : bi);
    });
    return ordered;
  }, [stats, date]);

  const plan = useMemo(() => {
    if (daysLeft === null || daysLeft <= 0) return [];
    const days = Math.min(daysLeft, 30);
    const perDay = Math.max(1, Math.ceil(weakFirst.length / days));
    const out: { day: number; topics: { subject: string; topic: string }[] }[] = [];
    for (let d = 0; d < days; d++) {
      const topics = weakFirst.slice(d * perDay, (d + 1) * perDay);
      if (topics.length === 0) break;
      out.push({ day: d + 1, topics });
    }
    return out;
  }, [daysLeft, weakFirst]);

  return (
    <div>
      <h1 className="text-3xl font-extrabold">Revision Planner</h1>
      <p className="mt-2 max-w-2xl text-[#0f2a2e]/75">
        Set your exam date and PaperPilot builds a day-by-day plan. Your weakest topics come first —
        the plan reorders itself as your quiz results improve.
      </p>

      <Card className="mt-6">
        <label className="block text-sm font-semibold">My exam date</label>
        <div className="mt-2 flex flex-wrap gap-3">
          <input
            type="date"
            value={date}
            onChange={(e) => { setDate(e.target.value); setSaved(false); }}
            className="rounded-full border border-[#0f2a2e]/25 px-4 py-2.5 text-sm"
          />
          <Button
            onClick={() => { setExamDate(date); setSaved(true); }}
            disabled={!date}
          >
            Save exam date
          </Button>
        </div>
        {saved && <p className="mt-2 text-sm text-[#0e7c66]">Saved. Your plan is below.</p>}
        {daysLeft !== null && (
          <p className="mt-3 text-lg font-bold">
            {daysLeft > 0 ? (
              <>⏳ {daysLeft} day{daysLeft === 1 ? "" : "s"} left until your exam</>
            ) : daysLeft === 0 ? (
              <>📝 Exam day is today — good luck!</>
            ) : (
              <>Exam date has passed — set your next exam date above.</>
            )}
          </p>
        )}
      </Card>

      {plan.length > 0 && (
        <div className="mt-6">
          <h2 className="text-xl font-bold">Your plan — weakest topics first</h2>
          <p className="mt-1 text-sm text-[#0f2a2e]/70">
            {ALL_TOPICS.length} topics across {SUBJECTS.length} subjects, spread over {plan.length} days.
            Each day: practise the topic in the Quiz, then flip its flashcards.
          </p>
          <div className="mt-4 space-y-3">
            {plan.map((d) => (
              <Card key={d.day}>
                <p className="font-bold">Day {d.day}</p>
                <ul className="mt-1 list-disc pl-5 text-sm leading-relaxed">
                  {d.topics.map((t) => (
                    <li key={`${t.subject}-${t.topic}`}>
                      <strong>{SUBJECTS.find((s) => s.id === t.subject)?.name}</strong> — {t.topic}
                    </li>
                  ))}
                </ul>
              </Card>
            ))}
          </div>
          <Card className="mt-4 bg-[#0e7c66]/5">
            <p className="text-sm leading-relaxed">
              <strong>Tip:</strong> finish each day with 10 minutes of flashcards. The plan updates
              automatically — once a weak topic improves in the Quiz, it moves down the list.
            </p>
          </Card>
        </div>
      )}

      {daysLeft === null && (
        <Card className="mt-6">
          <p className="text-sm">Pick your exam date above to generate your plan. No date yet? Try the Practice Quiz first — your weak topics will shape the plan when you do.</p>
        </Card>
      )}
    </div>
  );
}
