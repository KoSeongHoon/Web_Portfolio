import Link from "next/link";
import { profile } from "@/lib/content";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-10 border-b border-white/70 bg-white/75 backdrop-blur">
      <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-x-6 gap-y-2 px-5 py-3">
        <Link href="/" className="text-sm font-semibold text-stone-950">
          {profile.name}
        </Link>
        <nav className="flex flex-wrap gap-2 text-sm">
          <Link href="/work/planner/" className="rounded-full bg-orange-100 px-3 py-1 font-medium text-orange-800">
            던파플래너
          </Link>
          <Link href="/work/gapcheck/" className="rounded-full bg-emerald-100 px-3 py-1 font-medium text-emerald-800">
            GapCheck
          </Link>
          <a
            href={profile.github}
            className="rounded-full bg-sky-100 px-3 py-1 font-medium text-sky-800"
            target="_blank"
            rel="noreferrer"
          >
            GitHub
          </a>
        </nav>
      </div>
    </header>
  );
}
