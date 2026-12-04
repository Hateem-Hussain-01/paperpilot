import Link from "next/link";
import { Card } from "@/components/Nav";
import { SUBJECTS, QUESTIONS } from "@/lib/questions";

const FEATURES = [
  {
    href: "/paper",
    icon: "📄",
    title: "Paper → Quiz",
    text: "Upload any Cambridge past-paper PDF. PaperPilot reads it in your browser and turns it into a timed practice list — no upload, no server.",
  },
  {
    href: "/quiz",
    icon: "✏️",
    title: "Practice Quiz",
    text: "40 original syllabus-aligned questions across Maths, Physics, Chemistry and Biology — each with a plain-language, step-by-step explanation.",
  },
  {
    href: "/progress",
    icon: "🎯",
    title: "Weak-Topic Radar",
    text: "Every answer is tracked. Your dashboard ranks topics from weakest to strongest, so you always know what to revise next.",
  },
  {
    href: "/flashcards",
    icon: "🗂️",
    title: "Flashcards",
    text: "Spaced-repetition cards for the formulas and facts that win marks. Flip, mark known or unknown, and watch the deck shrink.",
  },
  {
    href: "/planner",
    icon: "📅",
    title: "Revision Planner",
    text: "Set your exam date and get a day-by-day plan that spreads every topic across the days you have left.",
  },
  {
    href: "/quiz",
    icon: "🔒",
    title: "Offline & Free",
    text: "No account. No API key. No payment. Everything runs in your browser and works on slow connections — built for students in Pakistan.",
  },
];

export default function Home() {
  return (
    <div>
      <section className="rounded-3xl bg-[#0f2a2e] px-6 py-12 text-white sm:px-12">
        <p className="text-sm font-semibold uppercase tracking-widest text-[#7fd4c0]">
          OpenVerse &apos;26 · Open Innovation
        </p>
        <h1 className="mt-3 max-w-2xl text-4xl font-extrabold leading-tight sm:text-5xl">
          Turn any past paper into your personal AI tutor.
        </h1>
        <p className="mt-4 max-w-2xl text-lg text-white/80">
          PaperPilot helps Cambridge O/A Level students in Pakistan practise with real past papers,
          understand every mistake, and walk into the exam knowing exactly what to revise — free,
          offline, and without an account.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/paper" className="rounded-full bg-[#0e7c66] px-6 py-3 text-sm font-semibold text-white hover:bg-[#0b6a57]">
            Upload a past paper →
          </Link>
          <Link href="/quiz" className="rounded-full border border-white/40 px-6 py-3 text-sm font-semibold text-white hover:bg-white/10">
            Start a practice quiz
          </Link>
        </div>
        <div className="mt-10 flex flex-wrap gap-8 text-sm">
          <div><span className="block text-2xl font-bold">{QUESTIONS.length}</span>practice questions</div>
          <div><span className="block text-2xl font-bold">{SUBJECTS.length}</span>subjects · 9709 / 9702 / 9701 / 9700</div>
          <div><span className="block text-2xl font-bold">100%</span>free &amp; offline</div>
          <div><span className="block text-2xl font-bold">0</span>accounts or API keys</div>
        </div>
      </section>

      <section className="mt-10">
        <h2 className="text-2xl font-bold">The problem</h2>
        <p className="mt-2 max-w-3xl text-[#0f2a2e]/75">
          Over 1,600 Cambridge past papers are available — but they are static PDFs. Students solve
          them and never learn <em>why</em> they got a question wrong. Paid AI tutors need foreign
          cards and monthly fees most Pakistani families cannot afford, and cloud-only tools fail on
          slow connections. PaperPilot fixes all three: it reads the paper, explains the mistakes,
          and runs entirely on the student&apos;s own device.
        </p>
      </section>

      <section className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {FEATURES.map((f) => (
          <Link key={f.title} href={f.href}>
            <Card className="h-full transition hover:-translate-y-0.5 hover:shadow-md">
              <div className="text-3xl">{f.icon}</div>
              <h3 className="mt-3 text-lg font-bold">{f.title}</h3>
              <p className="mt-1 text-sm leading-relaxed text-[#0f2a2e]/70">{f.text}</p>
            </Card>
          </Link>
        ))}
      </section>

      <section className="mt-10">
        <h2 className="text-2xl font-bold">Subjects covered</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {SUBJECTS.map((s) => (
            <Link key={s.id} href={`/quiz?subject=${s.id}`}>
              <Card className="h-full">
                <p className="text-xs font-bold uppercase tracking-widest text-[#0e7c66]">{s.code}</p>
                <h3 className="mt-1 text-lg font-bold">{s.name}</h3>
                <p className="text-sm text-[#0f2a2e]/70">{s.tagline}</p>
                <p className="mt-3 text-sm font-semibold text-[#0e7c66]">Practise →</p>
              </Card>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
