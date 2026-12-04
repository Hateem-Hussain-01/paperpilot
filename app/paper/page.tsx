"use client";

import { useRef, useState } from "react";
import { extractPaper, suggestTopics, type PaperResult } from "@/lib/pdf";
import { QUESTIONS } from "@/lib/questions";
import { Button, Card } from "@/components/Nav";

type Mark = "unmarked" | "got" | "help";

export default function PaperPage() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [paper, setPaper] = useState<PaperResult | null>(null);
  const [fileName, setFileName] = useState("");
  const [marks, setMarks] = useState<Record<string, Mark>>({});
  const [elapsed, setElapsed] = useState(0);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  async function onFile(f: File | undefined) {
    if (!f) return;
    setLoading(true);
    setError("");
    setPaper(null);
    setMarks({});
    setFileName(f.name);
    try {
      const result = await extractPaper(f);
      if (result.questions.length === 0) {
        setError(
          "No numbered questions found in this PDF. It may be a scanned image PDF (no text layer) — try a text-based past paper, or use the Practice Quiz instead."
        );
      } else {
        setPaper(result);
        setElapsed(0);
        if (timerRef.current) clearInterval(timerRef.current);
        timerRef.current = setInterval(() => setElapsed((e) => e + 1), 1000);
      }
    } catch (e) {
      setError("Could not read this PDF. Please try a different file.");
      console.error(e);
    } finally {
      setLoading(false);
    }
  }

  const got = Object.values(marks).filter((m) => m === "got").length;
  const help = Object.values(marks).filter((m) => m === "help").length;
  const mm = String(Math.floor(elapsed / 60)).padStart(2, "0");
  const ss = String(elapsed % 60).padStart(2, "0");

  return (
    <div>
      <h1 className="text-3xl font-extrabold">Paper → Quiz</h1>
      <p className="mt-2 max-w-2xl text-[#0f2a2e]/75">
        Upload any Cambridge past-paper PDF. PaperPilot reads it <strong>in your browser</strong> —
        the file never leaves your device — and turns it into a timed practice list. Attempt each
        question on paper, then mark it <em>Got it</em> or <em>Need help</em>. Questions you flag
        become your revision list.
      </p>

      <Card className="mt-6">
        <label className="block cursor-pointer rounded-xl border-2 border-dashed border-[#0e7c66]/50 bg-[#0e7c66]/5 px-6 py-8 text-center">
          <span className="text-3xl">📄</span>
          <span className="mt-2 block font-semibold">
            {loading ? "Reading your paper…" : "Choose a past-paper PDF"}
          </span>
          <span className="mt-1 block text-sm text-[#0f2a2e]/60">
            Works best with text-based PDFs (e.g. 9709/9702/9701/9700 question papers). Max ~60 questions per paper.
          </span>
          <input
            type="file"
            accept="application/pdf"
            className="hidden"
            disabled={loading}
            onChange={(e) => onFile(e.target.files?.[0])}
          />
        </label>
        {error && <p className="mt-3 rounded-xl bg-red-50 p-3 text-sm text-red-700">{error}</p>}
      </Card>

      {paper && (
        <div className="mt-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-xl font-bold">{fileName}</h2>
              <p className="text-sm text-[#0f2a2e]/70">
                {paper.pages} pages · {paper.questions.length} questions found · ⏱ {mm}:{ss}
              </p>
            </div>
            <div className="flex gap-2 text-sm font-semibold">
              <span className="rounded-full bg-[#0e7c66]/10 px-3 py-1 text-[#0e7c66]">✓ Got it: {got}</span>
              <span className="rounded-full bg-red-50 px-3 py-1 text-red-700">? Need help: {help}</span>
              <span className="rounded-full bg-[#0f2a2e]/5 px-3 py-1">Left: {paper.questions.length - got - help}</span>
            </div>
          </div>

          {help > 0 && (
            <Card className="mt-4 bg-red-50/60">
              <p className="text-sm font-semibold">
                Your revision list: {help} question{help === 1 ? "" : "s"} to revisit. The topics below
                are the ones to practise in the Quiz section:
              </p>
              <p className="mt-1 text-sm">
                {[
                  ...new Set(
                    paper.questions
                      .filter((q) => marks[q.id] === "help")
                      .flatMap((q) => suggestTopics(q.text))
                  ),
                ].join(" · ") || "No topic match — practise the flagged questions again from the paper."}
              </p>
            </Card>
          )}

          <div className="mt-4 space-y-3">
            {paper.questions.map((q) => {
              const topics = suggestTopics(q.text);
              const related = QUESTIONS.filter((b) => topics.includes(b.topic)).slice(0, 1);
              const mark = marks[q.id] ?? "unmarked";
              return (
                <Card key={q.id}>
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-bold uppercase tracking-widest text-[#0e7c66]">Question {q.number}</p>
                      <p className="mt-1 text-sm leading-relaxed">{q.text}</p>
                      {topics.length > 0 && (
                        <p className="mt-2 text-xs text-[#0f2a2e]/60">Related topics: {topics.join(", ")}</p>
                      )}
                      {related.length > 0 && mark === "help" && (
                        <p className="mt-2 rounded-lg bg-[#0e7c66]/10 p-3 text-sm">
                          <strong>Try this first:</strong> {related[0].question}
                          <br />
                          <span className="text-[#0f2a2e]/75">{related[0].explanation}</span>
                        </p>
                      )}
                    </div>
                    <div className="flex shrink-0 gap-2">
                      <button
                        onClick={() => setMarks((m) => ({ ...m, [q.id]: "got" }))}
                        className={`rounded-full px-3 py-1.5 text-xs font-bold ${mark === "got" ? "bg-[#0e7c66] text-white" : "border border-[#0e7c66]/40 text-[#0e7c66] hover:bg-[#0e7c66]/10"}`}
                      >
                        ✓ Got it
                      </button>
                      <button
                        onClick={() => setMarks((m) => ({ ...m, [q.id]: "help" }))}
                        className={`rounded-full px-3 py-1.5 text-xs font-bold ${mark === "help" ? "bg-red-600 text-white" : "border border-red-400/60 text-red-700 hover:bg-red-50"}`}
                      >
                        ? Need help
                      </button>
                    </div>
                  </div>
                </Card>
              );
            })}
          </div>

          <div className="mt-6 flex flex-wrap gap-3">
            <Button
              onClick={() => {
                if (timerRef.current) clearInterval(timerRef.current);
                setPaper(null);
                setMarks({});
              }}
              variant="outline"
            >
              Upload a different paper
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
