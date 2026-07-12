// TODO 표시된 곳만 본인 정보로 채우면 됩니다.

export const profile = {
  name: "양유진",
  handle: "@yangyujin",
  role: "MES · 제조 시스템 개발자",
  thesis: "현장의 흐름을 데이터 구조로 옮깁니다.",
  location: "Seoul, KR",
  email: "mollyyang1229@gmail.com",
  github: "https://github.com/YYJ-1229",
  status: {
    open: true,
    label: "제조 도메인의 다음단계로 나아갈 기회를 찾고있습니다."
  }
};

export type Project = {
  slug: string;
  title: string;
  summary: string;
  metric: { value: string; label: string };
  stack: string[];
  year: string;
  href?: string;
  repo?: string;
  slugYN?: boolean;
};

export const projects: Project[] = [
  {
    slug: "id-commute",
    title: "구역별 출퇴근 QR 등록",
    summary:
      "얼굴 인식으로 출근은 찍혔지만 실제로 작업 구역에 들어오지 않는 경우가 있었습니다. 출근 기록과 실제 근무 위치가 따로 놀았습니다. 작업 위치에 놓인 패드에서 QR을 스캔해 두 기록을 대조하는 조회 화면을 만들고, 부서 · 라인 · 작업자 역할 기준으로 현황을 볼 수 있게 했습니다. 등록 화면은 선택한 팀 · 위치 · 역할을 세션에 저장해, 패드를 다시 켜도 매번 다시 고르지 않아도 되도록 했습니다.",
    metric: {
      value: "출근 기록 ≠ 근무 위치",
      label: "대조 가능해진 두 데이터"
    },
    stack: ["MES", "QR", "세션 관리", "현장 인터뷰"],
    year: "2025.03",
    slugYN: false
  },
  {
    slug: "outsourcing-io",
    title: "재단물 외주 입출고 관리",
    summary:
      "외주 공정의 검수 결과와 수량 변동이 엑셀로만 관리되어, 바이어 보고와 전산 재고가 따로 놀았습니다. 전체 입출고를 관리하는 Master와 번들·낱장 단위 이력을 관리하는 Detail로 테이블을 나누고, 공장 고유 QR로 번들별 수량을 추적하도록 설계했습니다. 합계만 보던 방식에서 낱장 단위로 내려가면서 수량이 왜 바뀌었는지 되짚을 수 있게 됐습니다. 바이어 보고 양식은 기존과 똑같이 시스템에서 조회되도록 맞춰, 현장의 전환 부담을 없앴습니다.",
    metric: { value: "월 500장+", label: "실시간 전산 반영된 검수 결과" },
    stack: ["Java", "JavaScript", "Oracle", "QR"],
    year: "2025.08 — 2025.12",
    slugYN: true
  },
  {
    slug: "material-request",
    title: "부자재 출고 요청",
    summary:
      "부자재는 마스터 코드가 같아도 자재명의 띄어쓰기나 요척 값 차이로 하위 seq가 따로 발급되고 있었습니다. 같은 자재가 여러 행으로 흩어져, 수량을 합산할 기준 자체가 없었습니다. 자재명과 사이즈를 실질 식별자로 삼아 흩어진 seq를 하나로 묶고, 요척은 가장 큰 값으로 통일해 보여줬습니다. 요청 수량은 우선순위가 가장 높은 seq 한 곳에만 기록되도록 해, 어느 행으로 요청이 들어와도 수량이 한 자리에 쌓이게 했습니다.",
    metric: { value: "seq 5 여 개 → 1개", label: "자재당 수량 집계 기준" },
    stack: ["MES", "Oracle", "마스터 데이터 정합성"],
    year: "2025.10 — 2025.11",
    slugYN: false
  },
  {
    slug: "overseas-mes",
    title: "해외 생산법인 MES 전개",
    summary:
      "인도네시아·베트남 생산법인에 MES를 적용했습니다. 같은 기능이라도 공장마다 작업 순서와 관리 기준이 달랐고, 하나로 묶으려면 무엇을 표준으로 고정하고 무엇을 법인별로 열어둘지 먼저 갈라야 했습니다. 표준화는 기능을 통일하는 일이 아니라 공통 기준을 만드는 일이라는 걸 여기서 배웠습니다.",
    metric: { value: "2개 법인", label: "인도네시아 · 베트남" },
    stack: ["Java", "Oracle", "MES", "요구사항 분석"],
    year: "2025.02 -",
    slugYN: false
  },
  {
    slug: "wms",
    title: "WMS — 입출고·재고관리",
    summary:
      "신한DS 금융SW 아카데미 팀 프로젝트. 입고·출고·재고관리 프로세스를 시스템으로 구현했습니다. 화면을 먼저 그리기보다 데이터가 어디서 생기고 어디로 흐르는지부터 잡아야 한다는 걸 처음 체감한 프로젝트입니다.",
    metric: { value: "입고 → 출고 → 재고", label: "구현한 전체 프로세스" },
    stack: ["typescript", "React"], // TODO: 실제 사용 기술로 수정
    year: "2023.08",
    repo: "https://github.com/Sun-in-Cloud/SI-Cloud-Front-end",
    slugYN: false
  }
];

// 경력을 git log 형식으로. 최신이 위. hash는 7자리 hex 아무거나.
export const log = [
  {
    hash: "e91c4a7",
    date: "2025.02 —",
    message: "SHINWON · Smart Factory팀 - MES 개발",
    current: true
  },
  {
    hash: "c19573b",
    date: "2024.06 — 2025.01",
    message: "재능e아카데미 · SM팀 - 백오피스 개발",
    current: false
  },
  {
    hash: "5b30df2",
    date: "2023.02 — 2023.08",
    message: "신한DS 금융SW 아카데미 · Fullstack 웹 개발 수료"
  },
  {
    hash: "a07e1c9",
    date: "2018.03 - 2023.02",
    message: "성신여자대학교 · 컴퓨터 공학과 학사 졸업"
  }
];

export const skills = [
  { group: "언어", items: ["Java", "JavaScript", "SQL"] },
  {
    group: "협업 · 언어",
    items: [
      "해외 생산법인 협업 (인도네시아 · 베트남)",
      "영어 (OPIc IH · TOEIC Speacking IH)"
    ]
  },
  { group: "그 외", items: ["TypeScript", "React", "Next.js", "Spring Boot"] }
];
