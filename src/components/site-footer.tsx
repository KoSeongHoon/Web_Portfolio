import { profile } from "@/lib/content";

export function SiteFooter() {
  return (
    <footer className="mt-auto border-t border-orange-200/80 bg-white/50">
      <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-3 px-5 py-6 text-sm text-stone-500">
        <p>{profile.name}</p>
        <a href={profile.github} className="hover:text-stone-950" target="_blank" rel="noreferrer">
          github.com/KoSeongHoon
        </a>
      </div>
    </footer>
  );
}
