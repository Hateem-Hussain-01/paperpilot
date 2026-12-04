import type { Metadata } from "next";
import Nav from "@/components/Nav";
import "./globals.css";

export const metadata: Metadata = {
  title: "PaperPilot — AI Study Copilot for Cambridge O/A Level Students",
  description:
    "Turn any Cambridge past paper into a practice quiz, find your weak topics, and plan revision. Free, offline-first, no account. Built for OpenVerse '26.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Nav />
        <main className="mx-auto max-w-5xl px-4 py-8">{children}</main>
        <footer className="border-t border-[#0f2a2e]/10 py-6 text-center text-sm text-[#0f2a2e]/60">
          PaperPilot — built solo by Muhammad Hateem Hussain for OpenVerse &apos;26 (CampusCode, Unstop).
          <br />
          Free forever. No account, no API key, no data leaves your device.
        </footer>
      </body>
    </html>
  );
}
