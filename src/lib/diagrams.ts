import type { CaseStudy } from "@/lib/content";

export type DiagramTone = "orange" | "amber" | "rose" | "emerald" | "teal" | "sky" | "violet" | "stone";

export type UseCaseItem = {
  label: string;
  detail: string;
  tone: DiagramTone;
  targets: string[];
};

export type SystemLink = {
  from: string;
  to: string;
  label: string;
};

export type FlowLink = {
  from: string;
  to: string;
  dashed?: boolean;
  label?: string;
};

export type SystemBox = {
  name: string;
  note: string;
  owner: "mine" | "team" | "external";
};

export type ArchItem = {
  name: string;
  note: string;
  owner: "mine" | "team" | "external";
};

export type ArchLayer = {
  rail: string;
  title: string;
  items: ArchItem[];
};

export type ErdField = {
  name: string;
  label: string;
  mark?: "PK" | "FK" | "UK";
};

export type ErdEntity = {
  name: string;
  table?: string;
  tone: DiagramTone;
  fields: ErdField[];
};

export type ErdLink = {
  from: string;
  to: string;
  card: string;
};

export type ProjectDiagrams = {
  slug: CaseStudy["slug"];
  useCaseLead: string;
  actor: string;
  actorNote: string;
  cases: UseCaseItem[];
  systems: SystemBox[];
  systemLinks?: SystemLink[];
  archLead: string;
  flows: FlowLink[];
  layers: ArchLayer[];
  erdLead: string;
  entities: ErdEntity[];
  links: ErdLink[];
};

export const diagrams: Record<CaseStudy["slug"], ProjectDiagrams> = {
  planner: {
    slug: "planner",
    useCaseLead: "사용자는 한 명입니다. 검색해서 담고, 이번 주 과제를 보고, 모험단을 이어서 찾습니다.",
    actor: "사용자",
    actorNote: "앱을 쓰는 사람",
    cases: [
      { label: "캐릭터 검색", detail: "서버와 이름으로 Neople에 조회", tone: "orange", targets: ["Neople API"] },
      { label: "플래너에 담기", detail: "검색 결과를 이번 주 목록에 추가", tone: "amber", targets: ["SQLite"] },
      { label: "주간 과제 확인", detail: "상급 던전, 레이드, 레기온", tone: "rose", targets: ["SQLite"] },
      { label: "모험단 이어서 찾기", detail: "한 캐릭터에서 같은 모험단 조회", tone: "violet", targets: ["Neople API"] },
      { label: "기록 남기기", detail: "담은 캐릭터와 클리어를 기기에 저장", tone: "sky", targets: ["SQLite"] },
    ],
    systems: [
      { name: "Neople API", note: "캐릭터·타임라인", owner: "external" },
      { name: "SQLite", note: "planner.db, 기기 안", owner: "mine" },
    ],
    archLead: "위에서 아래로 요청이 내려갑니다. 검색은 API로, 담아 둔 목록은 기기 데이터베이스로 갈라집니다.",
    flows: [
      { from: "사용자", to: "검색" },
      { from: "사용자", to: "홈" },
      { from: "사용자", to: "플래너" },
      { from: "검색", to: "검색 VM" },
      { from: "홈", to: "플래너 VM" },
      { from: "플래너", to: "플래너 VM" },
      { from: "검색 VM", to: "CharacterRepository" },
      { from: "플래너 VM", to: "CharacterRepository" },
      { from: "CharacterRepository", to: "NeopleApiClient" },
      { from: "CharacterRepository", to: "DatabaseService" },
    ],
    layers: [
      {
        rail: "화면",
        title: "Flutter",
        items: [
          { name: "검색", note: "character_search_screen", owner: "mine" },
          { name: "홈", note: "home_screen", owner: "mine" },
          { name: "플래너", note: "planner_screen", owner: "mine" },
        ],
      },
      {
        rail: "상태",
        title: "Riverpod",
        items: [
          { name: "검색 VM", note: "character_search_vm", owner: "mine" },
          { name: "플래너 VM", note: "planner_vm", owner: "mine" },
        ],
      },
      {
        rail: "데이터",
        title: "Repository",
        items: [{ name: "CharacterRepository", note: "조회 결과를 엔티티로 바꿈", owner: "mine" }],
      },
      {
        rail: "바깥",
        title: "API · DB",
        items: [
          { name: "NeopleApiClient", note: "http", owner: "external" },
          { name: "DatabaseService", note: "sqflite, planner.db v2", owner: "mine" },
        ],
      },
    ],
    erdLead: "앱이 처음 만들 때 실행하는 CREATE TABLE 세 개입니다. 강화 계획 같은 기획 초안의 테이블은 들어 있지 않습니다.",
    entities: [
      {
        name: "캐릭터",
        table: "Character",
        tone: "orange",
        fields: [
          { name: "id", label: "번호", mark: "PK" },
          { name: "characterId", label: "캐릭터 ID", mark: "UK" },
          { name: "name", label: "이름" },
          { name: "server", label: "서버" },
          { name: "serverId", label: "서버 ID" },
          { name: "class", label: "직업" },
          { name: "level", label: "레벨" },
          { name: "createdAt", label: "저장 시각" },
        ],
      },
      {
        name: "클리어 기록",
        table: "Timeline",
        tone: "rose",
        fields: [
          { name: "id", label: "번호", mark: "PK" },
          { name: "characterId", label: "캐릭터 ID", mark: "FK" },
          { name: "dungeonCode", label: "던전 코드" },
          { name: "dungeonName", label: "던전 이름" },
          { name: "clearedAt", label: "클리어 시각" },
        ],
      },
      {
        name: "플래너 항목",
        table: "PlannerItem",
        tone: "amber",
        fields: [
          { name: "id", label: "번호", mark: "PK" },
          { name: "characterId", label: "캐릭터 ID", mark: "FK" },
          { name: "contentName", label: "과제 이름" },
          { name: "isCompleted", label: "완료 여부" },
          { name: "createdAt", label: "만든 시각" },
        ],
      },
    ],
    links: [
      { from: "Character", to: "Timeline", card: "1 : N" },
      { from: "Character", to: "PlannerItem", card: "1 : N" },
    ],
  },
  gapcheck: {
    slug: "gapcheck",
    useCaseLead: "사용자는 전단지를 올리고, 비교 결과와 추이, 지도에서 마트를 봅니다. 인식과 저장은 팀 서버가 합니다.",
    actor: "사용자",
    actorNote: "웹 또는 안드로이드",
    cases: [
      { label: "전단지 올리기", detail: "파일 또는 카메라, 마트 선택", tone: "emerald", targets: ["Gemini", "Spring Boot"] },
      { label: "가격 비교 보기", detail: "품목별 소매가, 도매가, 차이", tone: "teal", targets: ["KAMIS", "Spring Boot"] },
      { label: "가격 추이 보기", detail: "1개월, 3개월, 6개월 그래프", tone: "sky", targets: ["KAMIS", "Spring Boot"] },
      { label: "마트 찾기", detail: "지도 핀과 이름 검색", tone: "violet", targets: ["Spring Boot"] },
    ],
    systems: [
      { name: "Gemini", note: "전단지 인식, 팀", owner: "team" },
      { name: "KAMIS", note: "도매·소매 시세", owner: "external" },
      { name: "Spring Boot", note: "API, 팀", owner: "team" },
      { name: "PostgreSQL", note: "저장, 팀", owner: "team" },
    ],
    systemLinks: [{ from: "Spring Boot", to: "PostgreSQL", label: "저장" }],
    archLead: "진한 칸이 제가 맡은 화면과 패키징입니다. 선은 그 화면이 팀 서버와 시세로 이어지는 길입니다.",
    flows: [
      { from: "사용자", to: "웹" },
      { from: "사용자", to: "Android" },
      { from: "웹", to: "전단지 업로드" },
      { from: "웹", to: "분석 결과" },
      { from: "웹", to: "가격 추이" },
      { from: "웹", to: "지도 검색" },
      { from: "전단지 업로드", to: "전단지 분석" },
      { from: "분석 결과", to: "전단지 분석" },
      { from: "분석 결과", to: "가격 API" },
      { from: "가격 추이", to: "가격 API" },
      { from: "지도 검색", to: "가격 API" },
      { from: "가격 API", to: "PostgreSQL" },
      { from: "가격 API", to: "KAMIS" },
      { from: "전단지 분석", to: "PostgreSQL" },
      { from: "전단지 분석", to: "Gemini" },
    ],
    layers: [
      {
        rail: "실행",
        title: "브라우저 · 앱",
        items: [
          { name: "웹", note: "Vite로 빌드한 화면", owner: "mine" },
          { name: "Android", note: "Cordova 패키징", owner: "mine" },
        ],
      },
      {
        rail: "화면",
        title: "TypeScript",
        items: [
          { name: "전단지 업로드", note: "파일, 카메라", owner: "mine" },
          { name: "분석 결과", note: "소매가·도매가·차이", owner: "mine" },
          { name: "가격 추이", note: "Chart.js, 1·3·6개월", owner: "mine" },
          { name: "지도 검색", note: "정렬과 이름 검색", owner: "mine" },
        ],
      },
      {
        rail: "서버",
        title: "Spring Boot",
        items: [
          { name: "가격 API", note: "추이 데이터", owner: "team" },
          { name: "전단지 분석", note: "품목·가격 추출", owner: "team" },
        ],
      },
      {
        rail: "바깥",
        title: "데이터 · 시세",
        items: [
          { name: "PostgreSQL", note: "팀 저장소", owner: "team" },
          { name: "KAMIS", note: "도매가, 전국 소매가", owner: "external" },
          { name: "Gemini", note: "이미지에서 품목 읽기", owner: "team" },
        ],
      },
    ],
    erdLead:
      "화면이 오가는 데이터 관계입니다. PostgreSQL 컬럼 정의는 팀 서버 작업이라, 테이블 이름을 지어 적지 않았습니다.",
    entities: [
      {
        name: "마트",
        tone: "emerald",
        fields: [
          { name: "이름", label: "지도와 전단지에 표시" },
          { name: "위치", label: "핀으로 표시" },
        ],
      },
      {
        name: "전단지",
        tone: "teal",
        fields: [
          { name: "마트", label: "어느 매장인지", mark: "FK" },
          { name: "이미지", label: "파일 또는 카메라" },
          { name: "등록 시점", label: "분석 결과 상단" },
        ],
      },
      {
        name: "상품",
        tone: "sky",
        fields: [
          { name: "전단지", label: "어느 장에서 읽었는지", mark: "FK" },
          { name: "이름", label: "품목" },
          { name: "소매가", label: "전단 가격" },
          { name: "도매가", label: "KAMIS 시세" },
          { name: "차이", label: "소매가 − 도매가" },
        ],
      },
      {
        name: "가격 추이",
        tone: "violet",
        fields: [
          { name: "상품", label: "상세로 들어간 품목", mark: "FK" },
          { name: "기간", label: "1개월 · 3개월 · 6개월" },
          { name: "도매가", label: "그래프 선" },
          { name: "소매가", label: "그래프 선" },
          { name: "KAMIS 소매가", label: "전국 평균" },
        ],
      },
    ],
    links: [
      { from: "마트", to: "전단지", card: "1 : N" },
      { from: "전단지", to: "상품", card: "1 : N" },
      { from: "상품", to: "가격 추이", card: "1 : N" },
    ],
  },
};
