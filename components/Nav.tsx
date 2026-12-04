"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const LINKS = [
  { href: "/", label: "Home" },
  { href: "/quiz", label: "Practice Quiz" },
  { href: "/paper", label: "Paper → Quiz" },
  { href: "/flashcards", label: "Flashcards" },
  { href: "/planner", label: "Revision Planner" },
  { href: "/progress", label: "My Progress" },
];

export default function Nav() {
  const path = usePathname();
  return (
    <header className="sticky top-0 z-10 border-b border-[#0f2a2e]/10 bg-[#f7f5ef]/95 backdrop-blur">
      <div className="mx-auto flex max-w-5xl flex-wrap items-center gap-2 px-4 py-3">
        <Link href="/" className="mr-2 flex items-center gap-2">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#0e7c66] text-lg font-bold text-white">P</span>
          <span className="text-lg font-extrabold tracking-tight text-[#0f2a2e]">
            Paper<span className="text-[#0e7c66]">Pilot</span>
          </span>
        </Link>
        <nav className="flex flex-wrap gap-1">
          {LINKS.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={`rounded-full px-3 py-1.5 text-sm font-medium ${
                path === l.href
                  ? "bg-[#0f2a2e] text-white"
                  : "text-[#0f2a2e]/70 hover:bg-[#0f2a2e]/5 hover:text-[#0f2a2e]"
              }`}
            >
              {l.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}

export function Card({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`rounded-2xl border border-[#0f2a2e]/10 bg-white p-5 shadow-sm ${className}`}>
      {children}
    </div>
  );
}

export function Button({
  children,
  onClick,
  variant = "primary",
  disabled,
  type,
}: {
  children: React.ReactNode;
  onClick?: () => void;
  variant?: "primary" | "outline" | "ghost";
  disabled?: boolean;
  type?: "button" | "submit";
}) {
  const base = "rounded-full px-5 py-2.5 text-sm font-semibold transition disabled:opacity-40";
  const styles =
    variant === "primary"
      ? "bg-[#0e7c66] text-white hover:bg-[#0b6a57]"
      : variant === "outline"
        ? "border border-[#0f2a2e]/25 text-[#0f2a2e] hover:bg-[#0f2a2e]/5"
        : "text-[#0e7c66] hover:bg-[#0e7c66]/10";
  return (
    <button type={type ?? "button"} onClick={onClick} disabled={disabled} className={`${base} ${styles}`}>
      {children}
    </button>
  );
}
