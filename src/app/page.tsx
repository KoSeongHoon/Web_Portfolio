import Image from "next/image";
import Link from "next/link";
import { TechChips } from "@/components/tech-chips";
import { profile, studies } from "@/lib/content";

const assetBase = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const skills = [...new Set(studies.flatMap((study) => study.stack))];

export default function Home() {
  return (
    <div className="mx-auto w-full max-w-5xl px-5 py-10 sm:py-14">
      <section className="overflow-hidden rounded-3xl border border-stone-200 bg-white shadow-sm">
        <div className="grid gap-8 px-6 py-8 sm:px-10 sm:py-12 lg:grid-cols-[1.4fr_0.8fr] lg:items-end">
          <div>
            <p className="text-sm font-medium text-teal-800">모바일 앱 · 웹 화면</p>
            <h1 className="mt-3 text-4xl font-semibold tracking-tight text-stone-950 sm:text-5xl">
              {profile.name}
            </h1>
            <p className="mt-4 max-w-xl text-base leading-7 text-stone-600 sm:text-lg sm:leading-8">
              {profile.summary}
            </p>
            <div className="mt-6 flex flex-wrap gap-3 text-sm">
              <a href="#work" className="rounded-full bg-stone-950 px-4 py-2 font-medium text-white">
                프로젝트 보기
              </a>
              <a
                href={profile.github}
                className="rounded-full border border-stone-300 px-4 py-2 font-medium text-stone-950"
                target="_blank"
                rel="noreferrer"
              >
                GitHub
              </a>
            </div>
          </div>
          <div className="rounded-2xl bg-stone-50 p-4">
            <p className="text-xs font-medium tracking-wide text-stone-500">직접 쓴 기술</p>
            <div className="mt-3">
              <TechChips names={skills} />
            </div>
          </div>
        </div>
      </section>

      <section id="work" className="mt-12">
        <div className="flex items-end justify-between gap-4">
          <h2 className="text-lg font-semibold text-stone-950">프로젝트</h2>
          <p className="text-sm text-stone-500">두 개, 문제와 맡은 일</p>
        </div>
        <div className="mt-4 grid gap-5 md:grid-cols-2">
          {studies.map((study, index) => {
            const cover = study.shots[0];
            return (
              <article
                key={study.slug}
                className="flex flex-col overflow-hidden rounded-3xl border border-stone-200 bg-white shadow-sm"
              >
                {cover ? (
                  <Link href={`/work/${study.slug}/`} className="block bg-stone-100">
                    <Image
                      src={`${assetBase}${cover.src}`}
                      alt={cover.alt}
                      width={cover.width ?? 390}
                      height={cover.height ?? 844}
                      className="h-52 w-full object-cover object-top sm:h-60"
                    />
                  </Link>
                ) : null}
                <div className="flex flex-1 flex-col p-5">
                  <p className="text-xs font-medium tracking-wide text-stone-500">
                    0{index + 1} · {study.eyebrow}
                  </p>
                  <h3 className="mt-2 text-2xl font-semibold tracking-tight">
                    <Link href={`/work/${study.slug}/`} className="hover:text-teal-800">
                      {study.title}
                    </Link>
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-stone-600">{study.summary}</p>
                  <div className="mt-4">
                    <TechChips names={study.stack} />
                  </div>
                  <Link
                    href={`/work/${study.slug}/`}
                    className="mt-5 inline-flex text-sm font-medium text-stone-950"
                  >
                    케이스 스터디 보기 →
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section className="mt-12 grid gap-4 sm:grid-cols-2">
        <div className="rounded-3xl border border-stone-200 bg-white p-5">
          <p className="text-xs font-medium tracking-wide text-stone-500">개인</p>
          <h2 className="mt-2 text-lg font-semibold">던파플래너</h2>
          <p className="mt-2 text-sm leading-6 text-stone-600">
            설계부터 검색, 주간 과제 화면, SQLite 저장, Neople API까지 혼자 만들었습니다.
          </p>
        </div>
        <div className="rounded-3xl border border-stone-200 bg-white p-5">
          <p className="text-xs font-medium tracking-wide text-stone-500">팀 · 프론트엔드</p>
          <h2 className="mt-2 text-lg font-semibold">GapCheck</h2>
          <p className="mt-2 text-sm leading-6 text-stone-600">
            분석 화면, 가격 그래프, 프론트 이관, Cordova 패키징, 지도 검색 UI를 맡았습니다. 서버와 전단지 인식은 팀의 작업입니다.
          </p>
        </div>
      </section>
    </div>
  );
}
