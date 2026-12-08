import Link from "next/link";
import { ProjectDiagrams } from "@/components/project-diagrams";
import { ScreenMockup } from "@/components/screen-mockup";
import { TechChips } from "@/components/tech-chips";
import type { CaseStudy } from "@/lib/content";

const pageTheme = {
  planner: {
    banner: "from-orange-200 via-amber-100 to-rose-100",
    eyebrow: "text-orange-800",
    mark: "bg-orange-500",
    caption: "bg-orange-50 text-orange-900",
  },
  gapcheck: {
    banner: "from-emerald-200 via-teal-100 to-sky-100",
    eyebrow: "text-emerald-800",
    mark: "bg-emerald-500",
    caption: "bg-emerald-50 text-emerald-900",
  },
} as const;

export function CaseStudyView({ study }: { study: CaseStudy }) {
  const theme = pageTheme[study.slug];
  return (
    <article className="mx-auto w-full max-w-5xl px-5 py-10">
      <Link href="/" className="text-sm font-medium text-sky-800">
        ← 목록으로
      </Link>
      <div className={`mt-6 rounded-3xl bg-gradient-to-br ${theme.banner} px-6 py-8 sm:px-8`}>
        <p className={`text-sm font-medium ${theme.eyebrow}`}>{study.eyebrow}</p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight text-stone-950 sm:text-4xl">
          {study.title}
        </h1>
        <p className="mt-4 max-w-3xl text-base leading-7 text-stone-800 sm:text-lg">{study.summary}</p>
      </div>

      <dl className="mt-6 grid gap-3 text-sm sm:grid-cols-3">
        <div className="rounded-2xl bg-amber-100 p-4">
          <dt className="text-amber-800">기간</dt>
          <dd className="mt-1 font-medium text-amber-950">{study.period}</dd>
        </div>
        <div className="rounded-2xl bg-sky-100 p-4">
          <dt className="text-sky-800">역할</dt>
          <dd className="mt-1 font-medium text-sky-950">{study.role}</dd>
        </div>
        <div className="rounded-2xl bg-violet-100 p-4">
          <dt className="text-violet-800">범위</dt>
          <dd className="mt-1 font-medium text-violet-950">
            {study.slug === "planner" ? "혼자 설계하고 구현" : "화면과 패키징"}
          </dd>
        </div>
      </dl>

      <div className="mt-6">
        <p className="text-xs font-medium tracking-wide text-stone-500">내가 쓴 기술</p>
        <div className="mt-2">
          <TechChips names={study.stack} />
        </div>
      </div>

      {study.productStack ? (
        <div className="mt-5">
          <p className="text-xs font-medium tracking-wide text-stone-500">서비스 전체 · 팀의 작업</p>
          <div className="mt-2">
            <TechChips names={study.productStack} />
          </div>
        </div>
      ) : null}

      <Section title="서비스" paragraphs={study.built} mark={theme.mark} />

      {study.shots.length > 0 ? (
        <section className="mt-10">
          <h2 className="text-lg font-semibold text-neutral-950">화면</h2>
          <p className="mt-1 text-sm text-stone-500">기기 안에서 위쪽부터 한눈에 보이게 잘라 두었습니다.</p>
          <div
            className={`mockup-grid mt-4 grid gap-5 ${
              study.shotKind === "phone"
                ? "mockup-phones grid-cols-2 lg:grid-cols-4"
                : "mockup-browsers grid-cols-1 sm:grid-cols-2"
            }`}
          >
            {study.shots.map((shot) => (
              <ScreenMockup key={shot.src} shot={shot} kind={study.shotKind} />
            ))}
          </div>
        </section>
      ) : null}

      <ProjectDiagrams slug={study.slug} />

      <Section title="기여도" paragraphs={study.roleDetail} mark={theme.mark} />

      {study.commits ? (
        <section className="mt-10">
          <h2 className="text-lg font-semibold text-stone-950">커밋 근거</h2>
          <p className="mt-2 text-sm leading-6 text-stone-600">
            master에 올라간 제 커밋 중, 화면과 패키징에 해당하는 기록입니다. 저장소가 비공개라 링크는 권한이 있을 때만 열립니다.
          </p>
          <ol className="mt-4 divide-y divide-stone-200 overflow-hidden rounded-2xl border border-stone-200 bg-white">
            {study.commits.map((commit) => (
              <li key={commit.sha} className="flex flex-col gap-1 px-4 py-3 text-sm sm:flex-row sm:gap-4">
                <time className="shrink-0 text-stone-500 sm:w-28" dateTime={commit.date}>
                  {commit.date}
                </time>
                <a
                  href={`https://github.com/llabrynth/GapCheck/commit/${commit.sha}`}
                  className="text-neutral-950 underline decoration-neutral-300 underline-offset-2 hover:decoration-neutral-950"
                  target="_blank"
                  rel="noreferrer"
                >
                  {commit.message}
                </a>
              </li>
            ))}
          </ol>
        </section>
      ) : null}

      <ImprovementBoard study={study} />

      <section className="mt-10">
        <h2 className="text-lg font-semibold text-stone-950">링크</h2>
        <ul className="mt-3 grid gap-3 sm:grid-cols-2">
          {study.links.map((link) => (
            <li key={link.href} className="rounded-2xl border border-stone-200 bg-white p-4">
              <a
                href={link.href}
                className="text-sm font-medium text-stone-950 underline decoration-stone-300 underline-offset-2"
                target="_blank"
                rel="noreferrer"
              >
                {link.label}
              </a>
              <p className="print-url mt-1 hidden break-all text-xs text-stone-500">{link.href}</p>
              {link.note ? <p className="mt-1 text-sm text-stone-500">{link.note}</p> : null}
            </li>
          ))}
        </ul>
      </section>
    </article>
  );
}

function ImprovementBoard({ study }: { study: CaseStudy }) {
  const columns = [
    { key: "issue" as const, title: "문제점", tone: "bg-rose-50 text-rose-950" },
    { key: "direction" as const, title: "개선방향", tone: "bg-amber-50 text-amber-950" },
    { key: "result" as const, title: "개선된점", tone: "bg-emerald-50 text-emerald-950" },
  ];
  return (
    <section className="mt-10">
      <h2 className="flex items-center gap-2 text-lg font-semibold text-stone-950">
        <span className={`size-2.5 rounded-full ${pageTheme[study.slug].mark}`} />
        문제와 개선
      </h2>
      <div className="mt-3 hidden gap-3 sm:grid sm:grid-cols-3">
        {columns.map((column) => (
          <p key={column.title} className={`rounded-xl px-3 py-2 text-sm font-semibold ${column.tone}`}>
            {column.title}
          </p>
        ))}
      </div>
      <ol className="mt-3 space-y-3">
        {study.improvements.map((item, index) => (
          <li key={item.issue} className="grid gap-3 sm:grid-cols-3">
            {columns.map((column) => (
              <div key={column.key} className={`rounded-2xl p-4 ${column.tone}`}>
                <p className="text-xs font-semibold sm:hidden">{column.title}</p>
                <p className="mt-1 text-sm leading-6 sm:mt-0">
                  <span className="mr-1 font-semibold">{index + 1}.</span>
                  {item[column.key]}
                </p>
              </div>
            ))}
          </li>
        ))}
      </ol>
    </section>
  );
}

function Section({
  title,
  paragraphs,
  mark,
}: {
  title: string;
  paragraphs: string[];
  mark: string;
}) {
  return (
    <section className="mt-10">
      <h2 className="flex items-center gap-2 text-lg font-semibold text-stone-950">
        <span className={`size-2.5 rounded-full ${mark}`} />
        {title}
      </h2>
      <div className="mt-3 space-y-3 rounded-2xl border border-stone-200 bg-white p-5">
        {paragraphs.map((paragraph) => (
          <p key={paragraph} className="text-base leading-7 text-stone-700">
            {paragraph}
          </p>
        ))}
      </div>
    </section>
  );
}
