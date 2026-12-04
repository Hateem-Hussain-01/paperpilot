// Progress + planner storage. Everything is local — no server, no account.
// Keys are namespaced so PaperPilot never collides with other apps.

export interface Attempt {
  questionId: string;
  subject: string;
  topic: string;
  correct: boolean;
  at: number;
}

export interface Flashcard {
  id: string;
  subject: string;
  front: string;
  back: string;
  known: boolean;
}

const ATTEMPTS_KEY = "paperpilot.attempts.v1";
const CARDS_KEY = "paperpilot.cards.v1";
const EXAM_KEY = "paperpilot.examDate.v1";

function read<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function write(key: string, value: unknown) {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // storage full or blocked — app still works, progress just isn't saved
  }
}

export function getAttempts(): Attempt[] {
  return read<Attempt[]>(ATTEMPTS_KEY, []);
}

export function recordAttempt(a: Attempt) {
  write(ATTEMPTS_KEY, [...getAttempts(), a].slice(-500));
}

export function clearAttempts() {
  write(ATTEMPTS_KEY, []);
}

export function getCards(): Flashcard[] {
  return read<Flashcard[]>(CARDS_KEY, []);
}

export function saveCards(cards: Flashcard[]) {
  write(CARDS_KEY, cards);
}

export function getExamDate(): string {
  return read<string>(EXAM_KEY, "");
}

export function setExamDate(d: string) {
  write(EXAM_KEY, d);
}

export interface TopicStat {
  topic: string;
  subject: string;
  total: number;
  correct: number;
  pct: number;
}

export function topicStats(): TopicStat[] {
  const map = new Map<string, TopicStat>();
  for (const a of getAttempts()) {
    const key = `${a.subject}::${a.topic}`;
    const s = map.get(key) ?? { topic: a.topic, subject: a.subject, total: 0, correct: 0, pct: 0 };
    s.total += 1;
    if (a.correct) s.correct += 1;
    map.set(key, s);
  }
  return [...map.values()]
    .map((s) => ({ ...s, pct: Math.round((s.correct / s.total) * 100) }))
    .sort((a, b) => a.pct - b.pct);
}

export const DEFAULT_CARDS: Flashcard[] = [
  { id: "f1", subject: "maths", front: "Quadratic discriminant: when does ax² + bx + c = 0 have two distinct real roots?", back: "When b² − 4ac > 0. Equal roots when = 0, no real roots when < 0.", known: false },
  { id: "f2", subject: "maths", front: "Chain rule in one line", back: "Differentiate the outside, keep the inside, then multiply by the derivative of the inside.", known: false },
  { id: "f3", subject: "physics", front: "State Newton's second law as an equation", back: "F = ma — resultant force equals mass × acceleration.", known: false },
  { id: "f4", subject: "physics", front: "Wave equation", back: "v = fλ — speed = frequency × wavelength.", known: false },
  { id: "f5", subject: "chemistry", front: "Moles from mass", back: "moles = mass ÷ Mr. Always check units: mass in g, Mr in g/mol.", known: false },
  { id: "f6", subject: "chemistry", front: "Le Chatelier: what happens when pressure increases?", back: "Equilibrium shifts to the side with fewer moles of gas.", known: false },
  { id: "f7", subject: "biology", front: "Where does aerobic respiration happen?", back: "In the mitochondria — glucose + oxygen → carbon dioxide + water + energy.", known: false },
  { id: "f8", subject: "biology", front: "What does a competitive inhibitor do?", back: "It blocks the enzyme's active site by competing with the substrate for it.", known: false },
];
