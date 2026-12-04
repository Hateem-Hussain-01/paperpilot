"use client";

import { useEffect, useState } from "react";
import { clearAttempts, getAttempts, topicStats, type TopicStat } from "@/lib/store";
import { SUBJECTS } from "@/lib/questions";
import { Button, Card } from "@/components/Nav";

export default function ProgressPage() {
  const [stats, setStats] = useState<TopicStat[]>([]);
  const [total, setTotal] = useState(0);
  const [correct, setCorrect] = useState(0);

  function refresh() {
    setStats(topicStats());
    const a = getAttempts();
    setTotal(a.length);
    setCorrect(a.filter((x) => x.correct).length);
  }

  useEffect(refresh, []);

  const pct = total > 0 ? Math.round((correct / total) * 100) : null;

  return (
    <div>
      <h1 className="text-3xl font-extrabold">My Progress</h1>
      <p className="mt-2 max-w-2xl text-[#0f2a2e]/75">
        Your Weak-Topic Radar. Every quiz answer is counted here, weakest topic first — so you
        always know what to revise next. Stored only on this device.
      </p>

      {total === 0 ? (
        <Card className="mt-6">
          <p className="text-lg font-bold">No quiz attempts yet</p>
          <p className="mt-1 text-sm text-[#0f2a2e]/70">
            Take a Practice Quiz and your radar will appear here.
          </p>
          <div className="mt-4">
            <Button onClick={() => (window.location.href = "/quiz")}>Start a quiz →</Button>
          </div>
        </Card>
      ) : (
        <>
          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            <Card>
              <p className="text-3xl font-extrabold">{total}</p>
              <p className="text-sm text-[#0f2a2e]/70">questions attempted</p>
            </Card>
            <Card>
              <p className="text-3xl font-extrabold text-[#0e7c66]">{pct}%</p>
              <p className="text-sm text-[#0f2a2e]/70">overall accuracy</p>
            </Card>
            <Card>
              <p className="text-3xl font-extrabold">{stats.filter((s) => s.pct < 50).length}</p>
              <p className="text-sm text-[#0f2a2e]/70">topics below 50% — revise these first</p>
            </Card>
          </div>

          <h2 className="mt-8 text-xl font-bold">Weak-Topic Radar</h2>
          <div className="mt-4 space-y-3">
            {stats.map((s) => (
              <Card key={`${s.subject}-${s.topic}`}>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="font-semibold">
                    {SUBJECTS.find((x) => x.id === s.subject)?.name} — {s.topic}
                  </p>
                  <span className={`rounded-full px-3 py-1 text-sm font-bold ${s.pct < 50 ? "bg-red-50 text-red-700" : s.pct < 80 ? "bg-amber-50 text-amber-700" : "bg-[#0e7c66]/10 text-[#0e7c66]"}`}>
                    {s.correct}/{s.total} · {s.pct}%
                  </span>
                </div>
                <div className="mt-2 h-2 overflow-hidden rounded-full bg-[#0f2a2e]/10">
                  <div
                    className={`h-full ${s.pct < 50 ? "bg-red-500" : s.pct < 80 ? "bg-amber-500" : "bg-[#0e7c66]"}`}
                    style={{ width: `${s.pct}%` }}
                  />
                </div>
              </Card>
            ))}
          </div>

          <div className="mt-6">
            <Button
              variant="outline"
              onClick={() => {
                if (confirm("Clear all quiz history on this device?")) {
                  clearAttempts();
                  refresh();
                }
              }}
            >
              Clear my history
            </Button>
          </div>
        </>
      )}
    </div>
  );
}
