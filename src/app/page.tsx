import Image from "next/image";
import Link from "next/link";
import { TechChips } from "@/components/tech-chips";
import { profile, studies, type CaseStudy } from "@/lib/content";

const assetBase = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const skills = [...new Set(studies.flatMap((study) => study.stack))];

const cardTheme: Record<
  CaseStudy["slug"],
  { frame: string; label: string; link: string; wash: string }
> = {
  planner: {
    frame: "border-orange-200 bg-orange-50/70",
    label: "text-orange-700",
    link: "text-orange-700",
    wash: "bg-orange-100",
  },
  gapcheck: {
    frame: "border-emerald-200 bg-emerald-50/70",
    label: "text-emerald-700",
    link: "text-emerald-700",
    wash: "bg-emerald-100",
  },
};

export default function Home() {
  return (
    <div className="mx-auto w-full max-w-5xl px-5 py-10 sm:py-14">
      <section className="overflow-hidden rounded-3xl border border-orange-100 bg-gradient-to-br from-orange-50 via-white to-emerald-50 text-stone-950 shadow-sm">
        <div className="grid gap-8 px-6 py-8 sm:px-10 sm:py-12 lg:grid-cols-[1.35fr_0.85fr] lg:items-end">
          <div>
            <p className="text-sm font-medium text-orange-800">모바일 앱 · 웹 화면</p>
            <h1 className="mt-3 text-4xl font-semibold tracking-tight sm:text-5xl">{profile.name}</h1>
            <p className="mt-4 max-w-xl text-base leading-7 text-stone-700 sm:text-lg sm:leading-8">
              {profile.summary}
            </p>
            <div className="mt-6 flex flex-wrap gap-3 text-sm">
              <a href="#work" className="rounded-full bg-orange-700 px-4 py-2 font-medium text-white">
                프로젝트 보기
              </a>
              <a
                href={profile.github}
                className="rounded-full border border-stone-300 bg-white px-4 py-2 font-medium text-stone-800"
                target="_blank"
                rel="noreferrer"
              >
                GitHub
              </a>
            </div>
          </div>
          <div className="rounded-2xl border border-stone-200 bg-white p-4 text-stone-950">
            <p className="text-xs font-medium tracking-wide text-orange-800">직접 쓴 기술</p>
            <div className="mt-3">
              <TechChips names={skills} />
            </div>
          </div>
        </div>
      </section>

      <section id="work" className="mt-12">
        <div className="flex items-end justify-between gap-4">
          <h2 className="text-lg font-semibold text-stone-950">프로젝트</h2>
          <p className="text-sm text-stone-600">동작, 구조, 기여</p>
        </div>
        <div className="mt-4 grid gap-5 md:grid-cols-2">
          {studies.map((study, index) => {
            const cover = study.shots[0];
            const theme = cardTheme[study.slug];
            return (
              <article
                key={study.slug}
                className={`flex flex-col overflow-hidden rounded-3xl border shadow-sm ${theme.frame}`}
              >
                {cover ? (
                  <Link href={`/work/${study.slug}/`} className={`block ${theme.wash}`}>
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
                  <p className={`text-xs font-medium tracking-wide ${theme.label}`}>
                    0{index + 1} · {study.eyebrow}
                  </p>
                  <h3 className="mt-2 text-2xl font-semibold tracking-tight">
                    <Link href={`/work/${study.slug}/`} className={theme.link}>
                      {study.title}
                    </Link>
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-stone-700">{study.summary}</p>
                  <div className="mt-4">
                    <TechChips names={study.stack} />
                  </div>
                  <Link href={`/work/${study.slug}/`} className={`mt-5 inline-flex text-sm font-medium ${theme.link}`}>
                    케이스 스터디 보기 →
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section className="mt-12 grid gap-4 sm:grid-cols-2">
        <div className="rounded-3xl bg-orange-100 p-5">
          <p className="text-xs font-medium tracking-wide text-orange-700">개인</p>
          <h2 className="mt-2 text-lg font-semibold text-orange-950">던파플래너</h2>
          <p className="mt-2 text-sm leading-6 text-orange-950/80">
            설계부터 검색, 주간 과제 화면, SQLite 저장, Neople API까지 혼자 만들었습니다.
          </p>
        </div>
        <div className="rounded-3xl bg-emerald-100 p-5">
          <p className="text-xs font-medium tracking-wide text-emerald-700">팀 · 프론트엔드</p>
          <h2 className="mt-2 text-lg font-semibold text-emerald-950">GapCheck</h2>
          <p className="mt-2 text-sm leading-6 text-emerald-950/80">
            분석 화면, 가격 그래프, 프론트 이관, Cordova 패키징, 지도 검색 UI를 맡았습니다. 서버와 전단지 인식은 팀의 작업입니다.
          </p>
        </div>
      </section>
    </div>
  );
}
