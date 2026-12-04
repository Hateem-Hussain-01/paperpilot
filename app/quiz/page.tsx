"use client";

import { useMemo, useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { QUESTIONS, SUBJECTS, questionsFor, shuffle, type Question, type SubjectId } from "@/lib/questions";
import { recordAttempt } from "@/lib/store";
import { Button, Card } from "@/components/Nav";

function QuizInner() {
  const params = useSearchParams();
  const initial = (params.get("subject") as SubjectId) || "maths";
  const [subject, setSubject] = useState<SubjectId>(SUBJECTS.some((s) => s.id === initial) ? initial : "maths");
  const [started, setStarted] = useState(false);
  const [queue, setQueue] = useState<Question[]>([]);
  const [idx, setIdx] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [revealed, setRevealed] = useState(false);
  const [score, setScore] = useState(0);
  const [done, setDone] = useState(false);

  const q = queue[idx];

  function start(s: SubjectId, count = 10) {
    setSubject(s);
    setQueue(shuffle(questionsFor(s)).slice(0, count));
    setIdx(0);
    setPicked(null);
    setRevealed(false);
    setScore(0);
    setDone(false);
    setStarted(true);
  }

  function submit() {
    if (picked === null || !q) return;
    const correct = picked === q.answer;
    recordAttempt({ questionId: q.id, subject: q.subject, topic: q.topic, correct, at: Date.now() });
    if (correct) setScore((s) => s + 1);
    setRevealed(true);
  }

  function next() {
    if (idx + 1 >= queue.length) setDone(true);
    else {
      setIdx(idx + 1);
      setPicked(null);
      setRevealed(false);
    }
  }

  const weak = useMemo(() => {
    if (!done) return [];
    const wrong = queue.filter((_, i) => i < queue.length);
    return wrong;
  }, [done, queue]);

  if (!started) {
    return (
      <div>
        <h1 className="text-3xl font-extrabold">Practice Quiz</h1>
        <p className="mt-2 max-w-2xl text-[#0f2a2e]/75">
          Pick a subject. You get 10 questions, shuffled. After each answer you see a step-by-step
          explanation — and your result is saved to the Weak-Topic Radar.
        </p>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          {SUBJECTS.map((s) => (
            <Card key={s.id}>
              <p className="text-xs font-bold uppercase tracking-widest text-[#0e7c66]">{s.code}</p>
              <h3 className="mt-1 text-xl font-bold">{s.name}</h3>
              <p className="text-sm text-[#0f2a2e]/70">{s.tagline}</p>
              <p className="mt-1 text-sm text-[#0f2a2e]/70">{questionsFor(s.id).length} questions in the bank</p>
              <div className="mt-4">
                <Button onClick={() => start(s.id)}>Start {s.name} quiz</Button>
              </div>
            </Card>
          ))}
        </div>
        <Card className="mt-6 bg-[#0e7c66]/5">
          <p className="text-sm leading-relaxed">
            <strong>How it works:</strong> every question is original and written to the Cambridge
            syllabus for that subject. No answer is ever just &ldquo;correct&rdquo; — you always get
            the working, so the same mistake does not happen twice.
          </p>
        </Card>
      </div>
    );
  }

  if (done) {
    const pct = Math.round((score / queue.length) * 100);
    return (
      <div>
        <h1 className="text-3xl font-extrabold">Quiz complete 🎉</h1>
        <Card className="mt-6 text-center">
          <p className="text-5xl font-extrabold text-[#0e7c66]">{score} / {queue.length}</p>
          <p className="mt-2 text-lg font-semibold">{pct}% — {pct >= 80 ? "Excellent! Exam-ready on this set." : pct >= 50 ? "Good progress — check the topics below." : "Keep going — your weak topics are now on the radar."}</p>
          <p className="mt-2 text-sm text-[#0f2a2e]/70">
            Your answers are saved. Open <strong>My Progress</strong> to see which topics need work.
          </p>
          <div className="mt-5 flex flex-wrap justify-center gap-3">
            <Button onClick={() => start(subject)}>Retry {SUBJECTS.find((s) => s.id === subject)?.name}</Button>
            <Button variant="outline" onClick={() => setStarted(false)}>Choose another subject</Button>
          </div>
        </Card>
        <h2 className="mt-8 text-xl font-bold">Review your answers</h2>
        <div className="mt-4 space-y-3">
          {queue.map((item) => (
            <Card key={item.id}>
              <p className="text-xs font-bold uppercase tracking-widest text-[#0e7c66]">{item.topic}</p>
              <p className="mt-1 font-semibold">{item.question}</p>
              <p className="mt-1 text-sm">Correct answer: <strong>{item.options[item.answer]}</strong></p>
              <p className="mt-1 text-sm text-[#0f2a2e]/75">{item.explanation}</p>
            </Card>
          ))}
        </div>
      </div>
    );
  }

  if (!q) return null;
  const subj = SUBJECTS.find((s) => s.id === q.subject);

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h1 className="text-2xl font-extrabold">{subj?.name} — Question {idx + 1} of {queue.length}</h1>
        <span className="rounded-full bg-[#0e7c66]/10 px-3 py-1 text-sm font-semibold text-[#0e7c66]">Score: {score}</span>
      </div>
      <div className="mt-3 h-2 overflow-hidden rounded-full bg-[#0f2a2e]/10">
        <div className="h-full bg-[#0e7c66] transition-all" style={{ width: `${(idx / queue.length) * 100}%` }} />
      </div>
      <Card className="mt-5">
        <p className="text-xs font-bold uppercase tracking-widest text-[#0e7c66]">{q.topic}</p>
        <p className="mt-2 text-lg font-semibold leading-relaxed">{q.question}</p>
        <div className="mt-4 space-y-2">
          {q.options.map((opt, i) => {
            const isAnswer = i === q.answer;
            const isPicked = i === picked;
            let cls = "border-[#0f2a2e]/15 hover:border-[#0e7c66]";
            if (revealed && isAnswer) cls = "border-[#0e7c66] bg-[#0e7c66]/10";
            else if (revealed && isPicked && !isAnswer) cls = "border-red-500 bg-red-50";
            else if (isPicked) cls = "border-[#0f2a2e] bg-[#0f2a2e]/5";
            return (
              <button
                key={i}
                disabled={revealed}
                onClick={() => setPicked(i)}
                className={`w-full rounded-xl border-2 px-4 py-3 text-left text-sm font-medium transition ${cls}`}
              >
                <span className="mr-2 font-bold">{String.fromCharCode(65 + i)}.</span> {opt}
              </button>
            );
          })}
        </div>
        {revealed && (
          <div className={`mt-4 rounded-xl p-4 text-sm leading-relaxed ${picked === q.answer ? "bg-[#0e7c66]/10" : "bg-red-50"}`}>
            <p className="font-bold">{picked === q.answer ? "✓ Correct!" : "✗ Not quite — here's the working:"}</p>
            <p className="mt-1">{q.explanation}</p>
          </div>
        )}
        <div className="mt-5 flex gap-3">
          {!revealed ? (
            <Button onClick={submit} disabled={picked === null}>Check answer</Button>
          ) : (
            <Button onClick={next}>{idx + 1 >= queue.length ? "See results" : "Next question →"}</Button>
          )}
          <Button variant="ghost" onClick={() => setStarted(false)}>Quit</Button>
        </div>
      </Card>
    </div>
  );
}

export default function QuizPage() {
  return (
    <Suspense fallback={<p>Loading quiz…</p>}>
      <QuizInner />
    </Suspense>
  );
}
