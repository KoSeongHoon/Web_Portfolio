import Link from "next/link";
import { profile } from "@/lib/content";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-10 border-b border-stone-200 bg-stone-100/90 backdrop-blur">
      <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-x-6 gap-y-2 px-5 py-4">
        <Link href="/" className="text-sm font-semibold text-stone-950">
          {profile.name}
        </Link>
        <nav className="flex flex-wrap gap-x-4 gap-y-1 text-sm text-stone-600">
          <Link href="/work/planner/" className="hover:text-stone-950">
            던파플래너
          </Link>
          <Link href="/work/gapcheck/" className="hover:text-stone-950">
            GapCheck
          </Link>
          <a
            href={profile.github}
            className="hover:text-stone-950"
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
