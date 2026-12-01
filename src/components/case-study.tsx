import Image from "next/image";
import Link from "next/link";
import { TechChips } from "@/components/tech-chips";
import type { CaseStudy } from "@/lib/content";

const assetBase = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export function CaseStudyView({ study }: { study: CaseStudy }) {
  return (
    <article className="mx-auto w-full max-w-5xl px-5 py-10">
      <Link href="/" className="text-sm text-stone-500 hover:text-stone-950">
        ← 목록으로
      </Link>
      <p className="mt-6 text-sm font-medium text-teal-800">{study.eyebrow}</p>
      <h1 className="mt-2 text-3xl font-semibold tracking-tight text-stone-950 sm:text-4xl">
        {study.title}
      </h1>
      <p className="mt-4 max-w-3xl text-base leading-7 text-stone-600 sm:text-lg">{study.summary}</p>

      <dl className="mt-8 grid gap-3 text-sm sm:grid-cols-3">
        <div className="rounded-2xl border border-stone-200 bg-white p-4">
          <dt className="text-stone-500">기간</dt>
          <dd className="mt-1 font-medium text-stone-950">{study.period}</dd>
        </div>
        <div className="rounded-2xl border border-stone-200 bg-white p-4">
          <dt className="text-stone-500">역할</dt>
          <dd className="mt-1 font-medium text-stone-950">{study.role}</dd>
        </div>
        <div className="rounded-2xl border border-stone-200 bg-white p-4 sm:col-span-1">
          <dt className="text-stone-500">범위</dt>
          <dd className="mt-1 font-medium text-stone-950">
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

      <Section title="문제" paragraphs={study.problem} />
      <Section title="서비스" paragraphs={study.built} />
      <Section title="내가 한 일" paragraphs={study.roleDetail} />

      {study.shots.length > 0 ? (
        <section className="mt-10">
          <h2 className="text-lg font-semibold text-neutral-950">화면</h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            {study.shots.map((shot) => (
              <figure key={shot.src} className="overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-sm">
                <Image
                  src={`${assetBase}${shot.src}`}
                  alt={shot.alt}
                  width={shot.width ?? 390}
                  height={shot.height ?? 844}
                  className="h-auto w-full"
                />
                <figcaption className="border-t border-stone-200 px-3 py-2 text-sm text-stone-600">
                  {shot.caption}
                </figcaption>
              </figure>
            ))}
          </div>
        </section>
      ) : null}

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
              {link.note ? <p className="mt-1 text-sm text-stone-500">{link.note}</p> : null}
            </li>
          ))}
        </ul>
      </section>
    </article>
  );
}

function Section({ title, paragraphs }: { title: string; paragraphs: string[] }) {
  return (
    <section className="mt-10">
      <h2 className="text-lg font-semibold text-stone-950">{title}</h2>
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
