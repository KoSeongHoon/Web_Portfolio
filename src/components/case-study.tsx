import Image from "next/image";
import Link from "next/link";
import type { CaseStudy } from "@/lib/content";

const assetBase = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export function CaseStudyView({ study }: { study: CaseStudy }) {
  return (
    <article className="mx-auto w-full max-w-3xl px-5 py-10">
      <Link href="/" className="text-sm text-neutral-500 hover:text-neutral-950">
        목록으로
      </Link>
      <p className="mt-6 text-sm font-medium text-neutral-500">{study.eyebrow}</p>
      <h1 className="mt-2 text-3xl font-semibold tracking-tight text-neutral-950">
        {study.title}
      </h1>
      <p className="mt-4 text-base leading-7 text-neutral-700">{study.summary}</p>

      <dl className="mt-8 grid gap-4 border-y border-neutral-200 py-5 text-sm sm:grid-cols-3">
        <div>
          <dt className="text-neutral-500">기간</dt>
          <dd className="mt-1 text-neutral-950">{study.period}</dd>
        </div>
        <div>
          <dt className="text-neutral-500">역할</dt>
          <dd className="mt-1 text-neutral-950">{study.role}</dd>
        </div>
        <div>
          <dt className="text-neutral-500">내가 쓴 기술</dt>
          <dd className="mt-1 text-neutral-950">{study.stack.join(", ")}</dd>
        </div>
      </dl>

      {study.productStack ? (
        <p className="mt-4 text-sm leading-6 text-neutral-500">
          서비스 전체에는 {study.productStack.join(", ")}도 있습니다. 그 부분은 팀의 작업입니다.
        </p>
      ) : null}

      <Section title="문제" paragraphs={study.problem} />
      <Section title="서비스" paragraphs={study.built} />
      <Section title="내가 한 일" paragraphs={study.roleDetail} />

      {study.shots.length > 0 ? (
        <section className="mt-10">
          <h2 className="text-lg font-semibold text-neutral-950">화면</h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            {study.shots.map((shot) => (
              <figure key={shot.src} className="overflow-hidden rounded-lg border border-neutral-200 bg-neutral-50">
                <Image
                  src={`${assetBase}${shot.src}`}
                  alt={shot.alt}
                  width={shot.width ?? 390}
                  height={shot.height ?? 844}
                  className="h-auto w-full"
                />
                <figcaption className="border-t border-neutral-200 px-3 py-2 text-sm text-neutral-600">
                  {shot.caption}
                </figcaption>
              </figure>
            ))}
          </div>
        </section>
      ) : null}

      {study.commits ? (
        <section className="mt-10">
          <h2 className="text-lg font-semibold text-neutral-950">커밋 근거</h2>
          <p className="mt-2 text-sm leading-6 text-neutral-600">
            master에 올라간 제 커밋 중, 화면과 패키징에 해당하는 기록입니다. 저장소가 비공개라 링크는 권한이 있을 때만 열립니다.
          </p>
          <ol className="mt-4 divide-y divide-neutral-200 border-y border-neutral-200">
            {study.commits.map((commit) => (
              <li key={commit.sha} className="flex flex-col gap-1 py-3 text-sm sm:flex-row sm:gap-4">
                <time className="shrink-0 text-neutral-500 sm:w-28" dateTime={commit.date}>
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
        <h2 className="text-lg font-semibold text-neutral-950">링크</h2>
        <ul className="mt-3 space-y-3">
          {study.links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="text-sm font-medium text-neutral-950 underline decoration-neutral-300 underline-offset-2 hover:decoration-neutral-950"
                target="_blank"
                rel="noreferrer"
              >
                {link.label}
              </a>
              {link.note ? <p className="mt-1 text-sm text-neutral-500">{link.note}</p> : null}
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
      <h2 className="text-lg font-semibold text-neutral-950">{title}</h2>
      <div className="mt-3 space-y-3">
        {paragraphs.map((paragraph) => (
          <p key={paragraph} className="text-base leading-7 text-neutral-700">
            {paragraph}
          </p>
        ))}
      </div>
    </section>
  );
}
