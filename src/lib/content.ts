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

export type Improvement = {
  issue: string;
  direction: string;
  result: string;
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
  improvements: Improvement[];
  built: string[];
  roleDetail: string[];
  shots: Shot[];
  shotKind: "phone" | "browser";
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
    built: [
      "앱을 열면 서버를 고르고 캐릭터명을 입력해 검색합니다. 조회는 Neople API로 하고, 같은 이름이 여러 서버에 있으면 카드가 서버마다 나옵니다. 카드 왼쪽은 캐릭터 그림, 오른쪽은 서버와 이름, 그 아래 직업과 레벨입니다. 카드 아래 버튼으로 그 캐릭터만 플래너에 담습니다.",
      "플래너에 담은 캐릭터는 이번 주 과제가 한 목록으로 모입니다. 상급 던전, 레이드 노말과 하드, 레기온이 구역으로 나뉘고, 캐릭터마다 어디까지 했는지 표시합니다.",
      "캐릭터 이름으로 같은 모험단 멤버를 이어서 찾습니다. 한 캐릭터를 알면 같은 모험단의 다른 캐릭터를 플래너에 더 넣을 수 있습니다.",
      "담아 둔 목록은 기기에 SQLite로 남습니다. 화면은 Flutter, 화면 상태는 Riverpod이고, 화면·상태·도메인·데이터를 계층으로 나눠 두었습니다.",
    ],
    roleDetail: [
      "기여 범위는 앱 전체입니다. 요구 정리, 화면, API 클라이언트, 로컬 저장, 배포용 문서를 개인 프로젝트로 맡았습니다.",
      "검색 결과가 플래너 항목이 되는 흐름을 기여했습니다. 서버와 캐릭터명으로 조회하고, 그 카드를 이번 주 목록에 넣습니다.",
      "주간 과제를 던전, 레이드, 레기온으로 나누는 구조와 모험단 이어서 찾기, SQLite 저장도 같은 기여입니다.",
    ],
    improvements: [
      {
        issue:
          "캐릭터가 여러 개면 상급 던전, 레이드, 레기온을 매주 어디까지 했는지 게임 밖에서 따로 기억해야 했습니다.",
        direction:
          "공식 API로 캐릭터를 조회하고, 이번 주 과제를 던전·레이드·레기온으로 나눠 한 화면에 모으기로 했습니다.",
        result:
          "서버와 이름으로 검색해 플래너에 담으면, 구역이 나뉜 목록에서 캐릭터마다 진행이 보입니다.",
      },
      {
        issue: "같은 모험단 캐릭터도 서버와 이름을 하나씩 다시 찾아야 했습니다.",
        direction: "알고 있는 캐릭터 이름에서 같은 모험단을 이어서 찾게 하기로 했습니다.",
        result: "한 명을 알면 나머지를 처음부터 외우지 않아도 플래너에 더 넣을 수 있습니다.",
      },
      {
        issue: "검색만 하고 끝나면 앱을 다시 열 때 담아 둔 목록이 남지 않습니다.",
        direction: "담은 캐릭터와 클리어 기록을 기기 안 SQLite에 남기기로 했습니다.",
        result: "앱을 다시 열어도 플래너 목록이 그대로 있습니다.",
      },
    ],
    shots: [
      {
        src: "/planner/search.jpg",
        alt: "던파플래너 검색 화면. 서버 선택, 캐릭터명 입력, 검색 버튼이 있다.",
        caption: "검색",
      },
      {
        src: "/planner/search-result.jpg",
        alt: "디어사이드 검색 결과. 카인, 디레지에, 시로코 카드가 이어지고, 각 카드는 왼쪽 그림과 오른쪽의 서버, 이름, 이름 아래 직업, 레벨, 플래너에 추가 버튼으로 되어 있다.",
        caption: "검색 결과",
      },
      {
        src: "/planner/planner.jpg",
        alt: "플래너 화면. 디어사이드, 귀검사(여), 카인, 레벨 115. 상급 던전, 레기온, 레이드를 노말과 하드로 나눠 보여 준다.",
        caption: "이번 주 과제",
      },
      {
        src: "/planner/planner-detail.jpg",
        alt: "플래너 아래쪽. 레이드를 노말과 하드로 나눠 표시한다.",
        caption: "레이드",
      },
    ],
    shotKind: "phone",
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
    built: [
      "첫 화면에서 전단지 사진을 끌어다 놓거나 카메라로 찍습니다. 앞뒤 면을 함께 고를 수 있고, 어느 마트인지 고르면 그 전단지가 지도에도 연결됩니다. 낱개 단위를 kg로 환산할지 고른 뒤 가격 분석을 시작합니다.",
      "분석이 끝나면 그 전단지에서 읽은 상품이 목록으로 나옵니다. 상품마다 소매가, 도매가, 차이가 나란히 있고, 마트 이름과 등록 시점이 위에 붙습니다. 상품명, 가격, 원가율 순으로 다시 정렬할 수 있습니다. 사진에서 품목과 가격을 읽는 일과 그 데이터를 저장하는 서버는 팀의 작업입니다.",
      "상품을 누르면 가격 상세로 갑니다. 전단지 소매가와 KAMIS 도매가, 그 차이를 보여주고, 1개월·3개월·6개월 그래프에 도매가, 소매가, KAMIS 소매가(전국 평균)가 같이 그려집니다.",
      "마트 지도는 전단지가 등록된 마트를 핀으로 보여 줍니다. 이름으로 마트를 찾고, 그 마트의 전단지를 열면 같은 비교 결과로 들어갑니다.",
    ],
    roleDetail: [
      "기여의 중심은 가격 상세입니다. 도매가와 소매가를 비교하는 그래프와, 기간을 바꿔 숫자를 가져오는 API 연결을 넣었습니다.",
      "분석 결과에서 소매가, 도매가, 차이가 한눈에 읽히도록 배치한 것도 기여입니다. 홈의 파일 업로드와 카메라 촬영은 프론트를 옮길 때 같이 넘어갔습니다.",
      "React로 있던 분석·추이 화면을 frontend-vanilla로 모으고 TypeScript로 옮겼습니다. 모바일에서 그래프가 겹치지 않도록 간격도 조정했습니다.",
      "안드로이드에서 설치해 쓸 수 있도록 Cordova 패키징을 반복해 기여했습니다. 지도는 페이지를 처음 만든 일이 아니라, 이미 있던 화면의 정렬과 마트 이름 검색입니다.",
    ],
    improvements: [
      {
        issue:
          "상세 화면이 없을 때는 전단지 가격과 도매 시세를 나란히 봐도, 최근 몇 달의 흐름은 한 화면에서 보기 어려웠습니다.",
        direction: "상품 상세를 만들고, API로 기간 데이터를 받아 도매가와 소매가를 한 그래프에 올리기로 했습니다.",
        result: "1개월·3개월·6개월을 고르면 도매가, 소매가, KAMIS 소매가가 같이 그려집니다.",
      },
      {
        issue: "그래프 구간이 한 기간으로 고정되어 있고, 모바일에서는 같은 그래프가 겹쳐 보였습니다.",
        direction: "기간 선택을 남기고, 좁은 폭에서는 여백과 크기를 다시 맞추기로 했습니다.",
        result: "기간을 바꿔 볼 수 있고, 폰에서도 선이 겹치지 않게 간격이 맞습니다.",
      },
      {
        issue: "분석·추이 화면이 React와 이후 스크립트에 나뉘어, 홈의 카메라·파일과 따로 놀았습니다.",
        direction: "분석, 추이, 홈을 frontend-vanilla로 모은 다음 TypeScript로 옮기기로 했습니다.",
        result: "업로드부터 분석, 가격 추이까지 한 프론트에서 이어집니다.",
      },
      {
        issue: "웹 화면만으로는 폰에 설치하는 형태가 아니었고, 지도의 핀과 목록이 어긋나 보였습니다.",
        direction: "Cordova로 안드로이드 앱을 감싸고, 이미 있는 지도의 정렬과 이름 검색을 맞추기로 했습니다.",
        result:
          "설치 가능한 앱에서 마트 이름으로 찾고 전단지를 열 수 있습니다. 지도 페이지를 처음 만든 일과 전단지 인식, 서버 저장은 이 기여에 들어 있지 않습니다.",
      },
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
    shotKind: "browser",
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
