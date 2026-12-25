import type { PricingCopy } from "./types";

export const koPricing: PricingCopy = {
  meta: {
    title: "요금제 — Ruum 및 선택형 Ruum Cloud AI 패스",
    description:
      "Ruum 데스크톱 앱, CLI, MCP, BYOK는 GPL-3.0-only 무료 오픈소스입니다. 선택형 일회성 Ruum Cloud AI 패스는 세금 포함가이며 자동 갱신이 없습니다.",
  },
  hero: {
    eyebrow: "정직한 요금 · 자동 갱신 없음",
    titleLine1: "앱 본체는 영구 ₩0.",
    titleLine2: "호스팅 AI에만 결제하세요.",
    subtitle:
      "규칙은 단순합니다. 이미 API 키나 로컬 AI CLI가 있다면 한 푼도 낼 필요가 없습니다. 별도 설정 없는 호스팅 분석이 필요할 때만 일회성 기간 패스를 선택하세요.",
    badges: ["자동 갱신 없음", "세금 포함가", "무료 클라우드 체험 3회", "14일 환불 정책"],
  },
  currencySelector: {
    label: "지역 및 통화",
    paddleHint: "결제, 영수증 및 VAT / Sales Tax 처리는 Paddle.com(MoR)이 담당합니다.",
    alipayHint: "",
    autoRegionHint:
      "감지된 지역에 맞는 세금 포함 가격으로 자동 표시됩니다. 최종 결제 통화는 Ruum 앱 내 결제 화면에서 확정됩니다.",
    taxInclusiveBadge: "세금 포함",
  },
  freeCard: {
    badge: "무료 · GPL-3.0-ONLY",
    title: "오픈소스 코어",
    price: "₩0",
    cadence: "영구 무료 · 계정 불필요",
    description:
      "드라이브 시각화, Docker 용량 검사, SSH 진단, MCP 및 개인 API 키·로컬 CLI 연결을 제한 없이 사용할 수 있습니다.",
    highlights: [
      "네이티브 GPUI 트리맵 및 Windows NTFS MFT 직접 읽기",
      "로컬 볼륨 읽기 전용 잠금 포함 Docker 공간 탐색기",
      "sudo 없는 원격 SSH 스캔 및 HostIdentity 검증 스크립트",
      "O(1) Watchdog 및 8개 도구 stdio MCP 서버",
      "BYOK(OpenAI / Anthropic / Gemini) 및 로컬 CLI / ACP",
      "결제 전 테스트용 Ruum Cloud AI 무료 체험 3회 / 기기",
    ],
    cta: "Ruum 무료 다운로드",
  },
  proSection: {
    badge: "선택형 애드온 · 일회성 패스",
    title: "Ruum Cloud Pro 패스",
    subtitle:
      "API 키 관리도 자동 결제 걱정도 없습니다. 만료되어도 추가 청구되지 않으며 로컬 기능은 그대로 유지됩니다.",
    recommendedTag: "추천",
    oneTimeTag: "일회성 기간 패스",
    savePrefix: "절약",
    perMonthSuffix: "/월",
    passLabels: {
      30: "30일 패스",
      90: "90일 패스",
      365: "365일 패스",
    },
    passNotes: {
      30: "집중 디스크 정리나 호스팅 라우팅 체험에 적합.",
      90: "한 분기의 에이전트 캐시와 Docker 증가분을 커버.",
      365: "1년 내내 사용할 때 월 환산 최저가.",
    },
    ctaLabel: "Ruum에서 시작하기",
    ctaSubnote:
      "다운로드 후 설정 › AI › Ruum Cloud에서 무료 체험 3회, 패스 활성화, 교환 코드 입력이 가능합니다.",
    deliveryTitle: "활성화 절차",
    deliverySteps: [
      "macOS, Windows 또는 Linux에 Ruum을 설치하세요.",
      "설정 › AI › Ruum Cloud를 열고 무료 체험 3회를 먼저 실행하세요.",
      "30 / 90 / 365일 패스를 활성화하거나 교환 코드(RUUM-XXXX-XXXX-XXXX)를 입력하세요.",
    ],
  },
  comparison: {
    heading: "무료 범위와 패스 추가 혜택",
    featureCol: "기능",
    freeCol: "무료 오픈소스 (₩0)",
    proCol: "Ruum Cloud Pro 패스",
    rows: [
      { feature: "GPUI 트리맵 & Explore 검색 (Cmd/Ctrl+F)", freeValue: "포함", proValue: "포함" },
      { feature: "Docker 공간 검사 + 볼륨 잠금", freeValue: "포함", proValue: "포함" },
      { feature: "sudo 없는 SSH & 정리 스크립트 내보내기", freeValue: "포함", proValue: "포함" },
      {
        feature: "네이티브 캐시 정리 (pnpm/uv/npm/pip/go/bun)",
        freeValue: "포함",
        proValue: "포함",
      },
      { feature: "O(1) Watchdog & 8개 도구 stdio MCP", freeValue: "포함", proValue: "포함" },
      { feature: "BYOK API (OpenAI / Anthropic / Gemini)", freeValue: "포함", proValue: "포함" },
      { feature: "로컬 CLI / ACP (Claude, Codex, Cursor…)", freeValue: "포함", proValue: "포함" },
      {
        feature: "Ruum Cloud AI 게이트웨이 (Auto 라우팅)",
        freeValue: "3회 무료 체험",
        proValue: "30 / 90 / 365일",
      },
      { feature: "키 관리 및 모델 운영", freeValue: "직접 관리", proValue: "Ruum이 관리" },
      { feature: "자동 갱신", freeValue: "없음", proValue: "없음 (일회성)" },
    ],
  },
  morBox: {
    eyebrow: "MERCHANT OF RECORD · 세금 포함",
    title: "결제, 영수증 및 세금은 Paddle.com이 처리합니다.",
    body: "주문 절차는 온라인 리셀러 Paddle.com이 수행합니다. Paddle.com은 Merchant of Record로서 결제, 부가가치세·판매세 계산 및 납부, 영수증 발급, 환불을 처리합니다. USD, EUR, GBP, JPY, KRW 표시 가격은 모두 세금 포함가입니다.",
    linksLabel: {
      terms: "이용약관",
      privacy: "개인정보처리방침",
      refund: "환불 정책 (14일)",
      paddleTerms: "Paddle Buyer Terms",
    },
  },
  fup: {
    eyebrow: "가짜 '무제한 AI'는 약속하지 않습니다",
    title: "투명한 공정 사용 정책 (FUP)",
    body: "호스팅 추론에는 실제 비용이 듭니다. 무제한이라 포장하며 품질을 몰래 낮추는 대신 설정 화면에 3단계 예산 구간을 투명하게 표시합니다.",
    zones: [
      {
        label: "NORMAL",
        title: "전체 Auto 라우팅",
        detail: "일상적인 워크스테이션 및 서버 정리 분석에 충분한 기본 예산.",
      },
      {
        label: "LIGHT MODE",
        title: "경량 모드 전환",
        detail: "단기 사용량 급증 시 경량 모델로 이어가며 추가 요금은 없습니다.",
      },
      {
        label: "LIMIT REACHED",
        title: "다음 주기에 자동 초기화",
        detail: "초과 요금 없음. BYOK와 로컬 CLI는 언제든 계속 사용 가능합니다.",
      },
    ],
  },
  faq: {
    eyebrow: "솔직한 답변",
    title: "결제 전 궁금할 질문들",
    items: [
      {
        question: "왜 구독이 아닌 일회성 패스인가요?",
        answer:
          "디스크 정리는 몰아서 일어납니다. Docker나 에이전트 작업 후 수십 GB를 비울 때만 쓰다가 몇 달간 조용할 수 있기 때문에, 자동 결제 불안을 없앤 기간 패스로 구성했습니다.",
      },
      {
        question: "이미 Claude Code나 API 키가 있습니다. 사야 하나요?",
        answer:
          "대부분 필요하지 않습니다. 기존 키나 로컬 CLI를 연결해 ₩0으로 쓰세요. 키 관리 없이 바로 쓰고 싶은 분들을 위한 선택지입니다.",
      },
      {
        question: "패스가 만료되면 어떻게 되나요?",
        answer:
          "추가 청구는 없으며, 로컬 스캔·Docker·SSH·MCP·BYOK 기능은 영구적으로 계속 동작합니다.",
      },
      {
        question: "세금이 포함되어 있나요? 환불도 되나요?",
        answer:
          "네. Paddle 지원 통화(USD, EUR, GBP, JPY, KRW)는 모두 세금 포함가입니다. 첫 구매는 14일 환불 정책이 적용됩니다.",
      },
      {
        question: "클라우드 AI를 쓰면 제 파일 내용이 전송되나요?",
        answer:
          "아니요. 기본 로컬 모드에서는 기기 밖으로 아무것도 나가지 않습니다. 클라우드 분석 시에도 최소한의 비식별 디렉터리 요약만 전송합니다.",
      },
    ],
  },
};
