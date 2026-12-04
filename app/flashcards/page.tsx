"use client";

import { useEffect, useState } from "react";
import { DEFAULT_CARDS, getCards, saveCards, type Flashcard } from "@/lib/store";
import { Button, Card } from "@/components/Nav";

export default function FlashcardsPage() {
  const [cards, setCards] = useState<Flashcard[]>([]);
  const [idx, setIdx] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const saved = getCards();
    setCards(saved.length > 0 ? saved : DEFAULT_CARDS);
    setLoaded(true);
  }, []);

  useEffect(() => {
    if (loaded) saveCards(cards);
  }, [cards, loaded]);

  if (!loaded) return <p>Loading flashcards…</p>;
  const card = cards[idx];
  const known = cards.filter((c) => c.known).length;
  const remaining = cards.filter((c) => !c.known);

  function mark(knownVal: boolean) {
    setCards((cs) => cs.map((c) => (c.id === card.id ? { ...c, known: knownVal } : c)));
    setFlipped(false);
    if (idx + 1 < cards.length) setIdx(idx + 1);
    else setIdx(0);
  }

  function reset() {
    setCards(DEFAULT_CARDS.map((c) => ({ ...c, known: false })));
    setIdx(0);
    setFlipped(false);
  }

  return (
    <div>
      <h1 className="text-3xl font-extrabold">Flashcards</h1>
      <p className="mt-2 max-w-2xl text-[#0f2a2e]/75">
        Flip each card, try to recall the answer, then mark it. Cards you know leave the deck —
        cards you miss come back until you know them.
      </p>

      <div className="mt-6 flex flex-wrap items-center gap-4">
        <p className="text-sm font-semibold">
          {known} of {cards.length} known · {remaining.length} still to learn
        </p>
        <div className="h-2 w-48 overflow-hidden rounded-full bg-[#0f2a2e]/10">
          <div className="h-full bg-[#0e7c66]" style={{ width: `${(known / cards.length) * 100}%` }} />
        </div>
        <Button variant="ghost" onClick={reset}>Reset deck</Button>
      </div>

      {card && (
        <Card className="mt-6">
          <p className="text-xs font-bold uppercase tracking-widest text-[#0e7c66]">
            {card.subject} · Card {idx + 1} of {cards.length}
          </p>
          <button onClick={() => setFlipped((f) => !f)} className="mt-4 block w-full text-left">
            <p className="text-xl font-bold leading-relaxed">{flipped ? card.back : card.front}</p>
            <p className="mt-3 text-sm text-[#0e7c66]">{flipped ? "Tap to see the question again" : "Tap to reveal the answer"}</p>
          </button>
          <div className="mt-6 flex flex-wrap gap-3">
            <Button onClick={() => mark(true)}>✓ I knew this</Button>
            <Button variant="outline" onClick={() => mark(false)}>✗ Still learning</Button>
            <Button variant="ghost" onClick={() => { setFlipped(false); setIdx((idx + 1) % cards.length); }}>
              Skip →
            </Button>
          </div>
        </Card>
      )}

      <h2 className="mt-8 text-xl font-bold">All cards</h2>
      <div className="mt-3 grid gap-3 sm:grid-cols-2">
        {cards.map((c, i) => (
          <button
            key={c.id}
            onClick={() => { setIdx(i); setFlipped(false); }}
            className={`rounded-2xl border p-4 text-left text-sm ${c.known ? "border-[#0e7c66]/40 bg-[#0e7c66]/5" : "border-[#0f2a2e]/10 bg-white"}`}
          >
            <p className="font-semibold">{c.front}</p>
            <p className="mt-1 text-[#0f2a2e]/60">{c.known ? "✓ Known" : "○ Still learning"}</p>
          </button>
        ))}
      </div>
    </div>
  );
}
