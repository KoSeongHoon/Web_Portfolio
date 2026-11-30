import Link from "next/link";
import { profile, studies } from "@/lib/content";

export default function Home() {
  return (
    <div className="mx-auto w-full max-w-3xl px-5 py-12">
      <p className="text-sm text-neutral-500">포트폴리오</p>
      <h1 className="mt-3 text-4xl font-semibold tracking-tight">{profile.name}</h1>
      <p className="mt-4 max-w-2xl text-base leading-7 text-neutral-700">{profile.summary}</p>
      <div className="mt-6 flex flex-wrap gap-3 text-sm">
        <a
          href="#work"
          className="rounded-md bg-neutral-950 px-3 py-2 font-medium text-white"
        >
          프로젝트 보기
        </a>
        <a
          href={profile.github}
          className="rounded-md border border-neutral-300 px-3 py-2 font-medium text-neutral-950"
          target="_blank"
          rel="noreferrer"
        >
          GitHub
        </a>
      </div>

      <section id="work" className="mt-14">
        <h2 className="text-lg font-semibold">프로젝트</h2>
        <div className="mt-4 grid gap-4">
          {studies.map((study, index) => (
            <article key={study.slug} className="rounded-lg border border-neutral-200 p-5">
              <p className="text-sm text-neutral-500">
                0{index + 1} · {study.eyebrow}
              </p>
              <h3 className="mt-2 text-xl font-semibold">
                <Link href={`/work/${study.slug}/`} className="hover:underline">
                  {study.title}
                </Link>
              </h3>
              <p className="mt-2 text-sm leading-6 text-neutral-700">{study.summary}</p>
              <p className="mt-3 text-sm text-neutral-500">{study.stack.join(" · ")}</p>
              <Link
                href={`/work/${study.slug}/`}
                className="mt-4 inline-block text-sm font-medium text-neutral-950 underline decoration-neutral-300 underline-offset-2"
              >
                케이스 스터디
              </Link>
            </article>
          ))}
        </div>
      </section>

      <section className="mt-14 border-t border-neutral-200 pt-8">
        <h2 className="text-lg font-semibold">맡은 범위</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <div className="rounded-lg bg-neutral-50 p-4 text-sm leading-6 text-neutral-700">
            <p className="font-medium text-neutral-950">던파플래너</p>
            <p className="mt-2">개인 프로젝트입니다. 설계부터 화면, 저장, API 연동까지 혼자 만들었습니다.</p>
          </div>
          <div className="rounded-lg bg-neutral-50 p-4 text-sm leading-6 text-neutral-700">
            <p className="font-medium text-neutral-950">GapCheck</p>
            <p className="mt-2">
              팀 프로젝트입니다. 상세·분석 화면, 프론트 이관, Cordova 패키징, 지도 UI 정렬과 검색을 맡았습니다.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
