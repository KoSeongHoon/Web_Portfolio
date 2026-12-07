import type { ReactNode } from "react";
import { diagrams, type DiagramTone, type ProjectDiagrams } from "@/lib/diagrams";
import type { CaseStudy } from "@/lib/content";

const toneClass: Record<DiagramTone, string> = {
  orange: "bg-orange-100 text-orange-950 border-orange-200",
  amber: "bg-amber-100 text-amber-950 border-amber-200",
  rose: "bg-rose-100 text-rose-950 border-rose-200",
  emerald: "bg-emerald-100 text-emerald-950 border-emerald-200",
  teal: "bg-teal-100 text-teal-950 border-teal-200",
  sky: "bg-sky-100 text-sky-950 border-sky-200",
  violet: "bg-violet-100 text-violet-950 border-violet-200",
  stone: "bg-stone-100 text-stone-800 border-stone-200",
};

const headerClass: Record<DiagramTone, string> = {
  orange: "bg-orange-600",
  amber: "bg-amber-600",
  rose: "bg-rose-600",
  emerald: "bg-emerald-700",
  teal: "bg-teal-700",
  sky: "bg-sky-700",
  violet: "bg-violet-700",
  stone: "bg-stone-700",
};

const ownerLabel = {
  mine: "내 작업",
  team: "팀",
  external: "외부",
} as const;

export function ProjectDiagrams({ slug }: { slug: CaseStudy["slug"] }) {
  const data = diagrams[slug];
  const wash = slug === "planner" ? "from-white to-orange-50/70" : "from-white to-emerald-50/70";
  return (
    <section className="mt-10">
      <h2 className="text-lg font-semibold text-stone-950">구조</h2>
      <div className="mt-4 space-y-5">
        <UseCaseFigure data={data} wash={wash} />
        <ArchitectureFigure data={data} wash={wash} />
        <ErdFigure data={data} wash={wash} />
      </div>
    </section>
  );
}

function FigureFrame({
  kicker,
  title,
  lead,
  wash,
  children,
}: {
  kicker: string;
  title: string;
  lead: string;
  wash: string;
  children: ReactNode;
}) {
  return (
    <figure className="overflow-hidden rounded-3xl border border-stone-200 bg-white shadow-sm">
      <figcaption className="border-b border-stone-100 px-5 py-4">
        <p className="text-xs font-medium tracking-wide text-stone-500">{kicker}</p>
        <p className="mt-1 text-base font-semibold text-stone-950">{title}</p>
        <p className="mt-1 text-sm leading-6 text-stone-600">{lead}</p>
      </figcaption>
      <div className={`bg-gradient-to-br px-4 py-5 sm:px-5 ${wash}`}>{children}</div>
    </figure>
  );
}

function UseCaseFigure({ data, wash }: { data: ProjectDiagrams; wash: string }) {
  return (
    <FigureFrame kicker="01" title="유스케이스" lead={data.useCaseLead} wash={wash}>
      <div className="grid items-stretch gap-4 lg:grid-cols-[9rem_minmax(0,1fr)_13rem]">
        <div className="flex items-center gap-3 rounded-2xl bg-stone-950 px-4 py-4 text-white lg:flex-col lg:justify-center lg:text-center">
          <PersonIcon />
          <div>
            <p className="text-sm font-semibold">{data.actor}</p>
            <p className="text-xs text-stone-300">{data.actorNote}</p>
          </div>
        </div>
        <ul className="space-y-2 border-stone-200 lg:border-l lg:border-dashed lg:pl-4">
          {data.cases.map((item) => (
            <li
              key={item.label}
              className={`rounded-2xl border px-4 py-3 ${toneClass[item.tone]}`}
            >
              <p className="text-sm font-semibold">{item.label}</p>
              <p className="mt-0.5 text-xs leading-5 opacity-80">{item.detail}</p>
            </li>
          ))}
        </ul>
        <ul className="space-y-2">
          {data.systems.map((system) => (
            <li key={system.name} className="rounded-2xl border border-dashed border-stone-300 bg-white px-4 py-3">
              <div className="flex items-center justify-between gap-2">
                <p className="text-sm font-semibold text-stone-950">{system.name}</p>
                <OwnerBadge owner={system.owner} />
              </div>
              <p className="mt-0.5 text-xs text-stone-500">{system.note}</p>
            </li>
          ))}
        </ul>
      </div>
    </FigureFrame>
  );
}

function ArchitectureFigure({ data, wash }: { data: ProjectDiagrams; wash: string }) {
  return (
    <FigureFrame kicker="02" title="시스템 아키텍처" lead={data.archLead} wash={wash}>
      <div className="overflow-hidden rounded-2xl border border-stone-200">
        {data.layers.map((layer, index) => (
          <div
            key={layer.rail}
            className={`grid gap-3 px-3 py-3 sm:grid-cols-[5.5rem_minmax(0,1fr)] sm:items-center sm:px-4 ${
              index > 0 ? "border-t border-stone-200" : ""
            } ${index % 2 === 0 ? "bg-white" : "bg-stone-50"}`}
          >
            <div>
              <p className="text-[11px] font-medium tracking-wide text-stone-500">{layer.rail}</p>
              <p className="text-sm font-semibold text-stone-950">{layer.title}</p>
            </div>
            <ul className="flex flex-wrap gap-2">
              {layer.items.map((item) => (
                <li
                  key={item.name}
                  className={`min-w-36 flex-1 rounded-xl border px-3 py-2 ${
                    item.owner === "mine"
                      ? "border-stone-950 bg-white shadow-sm"
                      : "border-stone-200 bg-stone-100/80 text-stone-600"
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <p className={`text-sm font-semibold ${item.owner === "mine" ? "text-stone-950" : "text-stone-700"}`}>
                      {item.name}
                    </p>
                    <OwnerBadge owner={item.owner} />
                  </div>
                  <p className="mt-0.5 text-xs text-stone-500">{item.note}</p>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </FigureFrame>
  );
}

function ErdFigure({ data, wash }: { data: ProjectDiagrams; wash: string }) {
  return (
    <FigureFrame kicker="03" title="데이터 관계" lead={data.erdLead} wash={wash}>
      <div className={`grid gap-3 ${data.entities.length > 3 ? "md:grid-cols-2 xl:grid-cols-4" : "md:grid-cols-3"}`}>
        {data.entities.map((entity) => (
          <article key={entity.name} className="flex h-full flex-col overflow-hidden rounded-2xl border border-stone-200 bg-white">
            <header className={`px-4 py-3 text-white ${headerClass[entity.tone]}`}>
              <p className="text-sm font-semibold">{entity.name}</p>
              {entity.table ? <p className="font-mono text-xs text-white/80">{entity.table}</p> : null}
            </header>
            <ul className="flex-1 pb-1">
              {entity.fields.map((field) => (
                <li
                  key={field.name}
                  className="flex items-center justify-between gap-3 border-t border-stone-100 px-4 py-2 text-sm"
                >
                  <span className="min-w-0">
                    <span className="font-medium text-stone-950">{field.name}</span>
                    <span className="mt-0.5 block text-xs text-stone-500">{field.label}</span>
                  </span>
                  {field.mark ? (
                    <span className="shrink-0 rounded-md bg-stone-950 px-1.5 py-0.5 font-mono text-[10px] font-semibold text-white">
                      {field.mark}
                    </span>
                  ) : null}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
      <ul className="mt-4 flex flex-wrap gap-2">
        {data.links.map((link) => (
          <li
            key={`${link.from}-${link.to}`}
            className="rounded-full bg-stone-950 px-3 py-1.5 text-xs font-medium text-white"
          >
            {link.from}
            <span className="mx-1.5 text-stone-300">{link.card}</span>
            {link.to}
          </li>
        ))}
      </ul>
    </FigureFrame>
  );
}

function OwnerBadge({ owner }: { owner: "mine" | "team" | "external" }) {
  const style =
    owner === "mine"
      ? "bg-stone-950 text-white"
      : owner === "team"
        ? "bg-stone-200 text-stone-700"
        : "bg-white text-stone-600 ring-1 ring-stone-300";
  return <span className={`shrink-0 rounded-full px-2 py-0.5 text-[10px] font-semibold ${style}`}>{ownerLabel[owner]}</span>;
}

function PersonIcon() {
  return (
    <svg viewBox="0 0 48 48" className="size-10 shrink-0" aria-hidden="true">
      <circle cx="24" cy="14" r="7" fill="currentColor" />
      <path d="M8 40c2.2-8 8-12 16-12s13.8 4 16 12" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}
