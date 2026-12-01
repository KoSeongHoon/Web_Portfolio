export const profile = {
  name: "고성훈",
  github: "https://github.com/KoSeongHoon",
  summary:
    "모바일 앱과 웹 화면을 만듭니다. 던전앤파이터 주간 컨텐츠 앱은 검색, 화면, 저장, API까지 혼자 만들었고, 마트 전단지와 도매가를 비교하는 GapCheck에서는 분석 화면, 가격 그래프, 안드로이드 패키징을 맡았습니다.",
};

export type Shot = {
  src: string;
  alt: string;
  caption: string;
  width?: number;
  height?: number;
};

export type Commit = {
  date: string;
  message: string;
  sha: string;
};

export type CaseStudy = {
  slug: "planner" | "gapcheck";
  eyebrow: string;
  title: string;
  summary: string;
  period: string;
  role: string;
  stack: string[];
  productStack?: string[];
  problem: string[];
  built: string[];
  roleDetail: string[];
  shots: Shot[];
  commits?: Commit[];
  links: { label: string; href: string; note?: string }[];
};

const gapcheckRepo = "https://github.com/llabrynth/GapCheck";

export const studies: CaseStudy[] = [
  {
    slug: "planner",
    eyebrow: "개인 프로젝트",
    title: "던파플래너",
    summary:
      "던전앤파이터 캐릭터의 주간 컨텐츠 클리어 현황을 한 화면에서 관리하는 모바일 앱입니다. 설계, 화면, 데이터 저장, API 연동을 혼자 맡았습니다.",
    period: "2026년",
    role: "설계부터 구현까지",
    stack: ["Flutter", "Dart", "Riverpod", "SQLite", "Neople API"],
    problem: [
      "캐릭터가 여러 개면 상급 던전, 레이드, 레기온을 매주 어디까지 클리어했는지 따로 기억해야 합니다. 게임 밖에서도 그 목록을 보고, 같은 모험단 캐릭터를 한 번에 찾고 싶었습니다.",
    ],
    built: [
      "검색 화면에서 서버와 캐릭터명을 넣으면 Neople API로 조회하고, 결과 화면에서 플래너에 담습니다.",
      "플래너에는 이번 주 과제가 상급 던전, 레이드 노말과 하드, 레기온으로 나뉘어 쌓입니다.",
      "캐릭터 이름으로 같은 모험단 멤버를 이어서 찾습니다.",
      "화면은 Flutter, 상태는 Riverpod, 담아 둔 기록은 SQLite입니다. 화면, 상태, 도메인, 데이터 계층을 나눠 두었습니다.",
    ],
    roleDetail: [
      "수업 과제로 시작한 개인 프로젝트입니다. 요구 정리부터 네 개 화면, API 클라이언트, 로컬 저장, 배포용 문서까지 혼자 작성했습니다.",
    ],
    shots: [
      {
        src: "/planner/search.jpg",
        alt: "던파플래너 검색 화면. 서버 선택, 캐릭터명 입력, 검색 버튼이 있다.",
        caption: "검색",
      },
      {
        src: "/planner/search-result.jpg",
        alt: "캐릭터 후쿠시마우럭 검색 결과. 직업 마법사(남), 서버 카인, 레벨 115.",
        caption: "검색 결과",
      },
      {
        src: "/planner/planner.jpg",
        alt: "플래너 화면. 상급 던전 7개와 레기온 2개의 이번 주 과제.",
        caption: "이번 주 과제",
      },
      {
        src: "/planner/planner-detail.jpg",
        alt: "플래너 아래쪽. 레이드를 노말과 하드로 나눠 표시한다.",
        caption: "레이드",
      },
    ],
    links: [
      {
        label: "GitHub",
        href: "https://github.com/KoSeongHoon/App-Programming-Applications-Project",
      },
      {
        label: "프로젝트 소개 페이지",
        href: "https://koseonghoon.github.io/App-Programming-Applications-Project/",
      },
    ],
  },
  {
    slug: "gapcheck",
    eyebrow: "팀 프로젝트",
    title: "GapCheck",
    summary:
      "마트 전단지를 올리면 품목별 소매가를 도매 시세와 비교하는 서비스입니다. 저는 화면과 안드로이드 패키징을 맡았습니다.",
    period: "2026년 3월–11월",
    role: "프론트엔드, 안드로이드 패키징",
    stack: ["TypeScript", "Vite", "Chart.js", "Cordova"],
    productStack: ["Spring Boot", "PostgreSQL", "KAMIS", "Gemini"],
    problem: [
      "전단지의 소매가가 도매 시세보다 얼마나 높은지, 품목마다 바로 보기 어렵습니다. 팀은 전단지 사진에서 품목과 가격을 읽고, 도매가와 나란히 보여 주는 서비스를 만들었습니다.",
    ],
    built: [
      "서비스는 전단지 촬영, 품목·가격 추출, 도매가 비교, 가격 추이, 마트 지도로 이루어집니다.",
      "서버, 데이터베이스, 전단지 인식은 다른 팀원이 맡았습니다. 아래에 적은 화면과 패키징만 제 커밋으로 master에 올라가 있습니다.",
    ],
    roleDetail: [
      "상세 페이지를 만들어 도매가와 소매가 비교 그래프와 API 연결을 넣었습니다. 지금 서비스의 가격 추이는 1개월, 3개월, 6개월로 바꿔 보고, 도매가·소매가·KAMIS 소매가를 한 그래프에 올립니다.",
      "분석 결과 화면은 전단지에서 읽은 상품을 소매가, 도매가, 차이로 나열합니다. 홈에서는 파일과 카메라로 전단지를 올립니다. 이 화면들을 frontend-vanilla로 옮긴 뒤 TypeScript로 바꿨습니다.",
      "Cordova로 안드로이드 패키징을 반복해서 맞췄고, 지도 페이지에서는 UI 정렬과 마트 이름 검색을 맡았습니다. 지도 페이지를 처음 만든 일과 서버, 전단지 인식은 제 커밋이 아닙니다.",
    ],
    shots: [
      {
        src: "/gapcheck/home.jpg",
        alt: "GapCheck 첫 화면. 전단지 사진을 끌어다 놓거나 카메라로 찍어 가격 분석을 시작한다.",
        caption: "전단지 올리기",
        width: 1280,
        height: 900,
      },
      {
        src: "/gapcheck/analysis.jpg",
        alt: "이마트 성남점 전단지 분석 결과. 감귤, 쌀, 파, 감자의 소매가와 도매가, 차이를 보여 준다.",
        caption: "분석 결과",
        width: 1280,
        height: 1173,
      },
      {
        src: "/gapcheck/trend.jpg",
        alt: "감자 수미 가격 상세. 전단지 소매가 4,000원, KAMIS 도매가 1,800원, 6개월 가격 추이 그래프.",
        caption: "가격 추이",
        width: 1280,
        height: 947,
      },
      {
        src: "/gapcheck/map.jpg",
        alt: "성남 마트 지도. 전단지 있는 마트가 파란 핀으로 표시되고, 아래에서 마트 이름으로 검색한다.",
        caption: "마트 지도",
        width: 1280,
        height: 810,
      },
    ],
    commits: [
      { date: "2026-04-05", message: "고성훈 상세 페이지 구현", sha: "6c6cb39ddf" },
      { date: "2026-04-12", message: "상세 페이지 API호출 테스트", sha: "7c4d2cf81f" },
      { date: "2026-04-18", message: "api 관련 업데이트", sha: "78b8150938" },
      {
        date: "2026-04-25",
        message: "분석 상세페이지 도매가 소매가 비교 그래프",
        sha: "a5afaa02b5",
      },
      {
        date: "2026-05-18",
        message: "분석 페이지와 상세 페이지 UI 개선",
        sha: "e909dfdc38",
      },
      {
        date: "2026-05-18",
        message: "상세 페이지 기간별 조회 기능 추가 (1주일, 1개월, 3개월, 6개월)",
        sha: "789f112b7f",
      },
      {
        date: "2026-05-18",
        message: "기간별 데이터 단위 조정 (1개월-1주일, 3개월-2주일, 6개월-1달 단위)",
        sha: "1e3a7991b7",
      },
      {
        date: "2026-05-18",
        message: "도매가 vs 소매가 비교 차트를 6개월 단위로 고정",
        sha: "58e79e26d5",
      },
      {
        date: "2026-05-18",
        message: "도매가 vs 소매가 비교 차트를 1개월 단위로 변경",
        sha: "c7cef43336",
      },
      {
        date: "2026-05-18",
        message: "도매가 vs 소매가 차트를 6개월 데이터를 1개월씩 6개 구간으로 표시",
        sha: "59f4bc2b4f",
      },
      {
        date: "2026-05-18",
        message: "도매가 vs 소매가 차트 간소화 (평균값만 비교)",
        sha: "f1a389f0cf",
      },
      {
        date: "2026-05-18",
        message: "6개월 데이터를 정확히 6개 구간으로 표시하도록 수정",
        sha: "6f86ca806a",
      },
      { date: "2026-06-19", message: "모바일 그래프 조정", sha: "8e592e6c74" },
      { date: "2026-09-21", message: "프론트 마이그레이션", sha: "ce7d15f465" },
      {
        date: "2026-09-28",
        message: "1차 자바 스크립트 마이그레이션 완성",
        sha: "ce775572f3",
      },
      {
        date: "2026-09-28",
        message: "2차 마이그레이션(타입스크립트)",
        sha: "fd6b919f34",
      },
      { date: "2026-10-12", message: "프론트 엔드 코도바", sha: "77831553de" },
      { date: "2026-11-09", message: "코도바 패키징", sha: "3c69f000ad" },
      { date: "2026-11-16", message: "추가 코도바 패키징", sha: "0dfe2943dc" },
      {
        date: "2026-11-23",
        message: "지도 UI 정렬 및 검색 기능",
        sha: "24882e92fb",
      },
    ],
    links: [
      {
        label: "서비스",
        href: "https://d3qk6hwk9w5kdq.cloudfront.net",
      },
      {
        label: "팀 저장소",
        href: gapcheckRepo,
        note: "비공개 저장소입니다. 권한이 있는 계정으로만 열립니다.",
      },
    ],
  },
];

export function studyBySlug(slug: CaseStudy["slug"]) {
  const study = studies.find((item) => item.slug === slug);
  if (!study) {
    throw new Error(`Unknown study: ${slug}`);
  }
  return study;
}
