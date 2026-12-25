import {
  LEGAL_CONTACT_EMAIL,
  LEGAL_COUNTRY,
  LEGAL_EFFECTIVE_DATE,
  LEGAL_OPERATOR_NAME,
  PADDLE_BUYER_TERMS_URL,
  PADDLE_PRIVACY_URL,
  RUUM_REPO_URL,
  RUUM_SENTRY_TUNNEL_URL,
  RUUM_SITE_REPO_URL,
  RUUM_UPDATES_ORIGIN,
  SITE_ORIGIN,
} from "./constants.ts";
import type { LegalDictionary } from "./types";

export const koLegal: LegalDictionary = {
  terms: {
    metaTitle: "이용약관 (Terms of Service) — Ruum",
    metaDescription:
      "Ruum 오픈소스 앱과 선택형 Ruum Cloud AI 패스의 이용약관. Paddle.com Merchant of Record 고지, 공정 사용 정책, 디스크 정리 면책 조항 포함.",
    eyebrow: "법적 고지 · 이용약관",
    title: "이용약관",
    summary:
      "오픈소스 Ruum 앱, 선택형 Ruum Cloud AI 패스 및 Paddle.com을 통한 결제에 적용되는 약관입니다.",
    effectiveLabel: "시행일 / 최종 업데이트",
    effectiveDate: LEGAL_EFFECTIVE_DATE,
    tocTitle: "목차",
    facts: [
      { label: "운영자", value: `${LEGAL_OPERATOR_NAME} (개인 사업자)` },
      { label: "제품", value: "Ruum", href: SITE_ORIGIN },
      { label: "국가", value: LEGAL_COUNTRY },
      { label: "문의 이메일", value: LEGAL_CONTACT_EMAIL, href: `mailto:${LEGAL_CONTACT_EMAIL}` },
    ],
    callout: {
      title: "Merchant of Record 고지",
      body: "당사의 주문 절차는 온라인 리셀러 Paddle.com이 진행합니다. Paddle.com은 모든 주문의 Merchant of Record(판매 기록 주체)로서 고객 지원 문의와 환불·반품을 처리합니다. 구매에는 Paddle Buyer Terms도 함께 적용됩니다.",
      links: [{ label: "Paddle Buyer Terms 보기", href: PADDLE_BUYER_TERMS_URL, external: true }],
    },
    sections: [
      {
        id: "operator",
        heading: "1. 운영자 및 적용 범위",
        paragraphs: [
          `Ruum(${SITE_ORIGIN})은 ${LEGAL_COUNTRY}에 소재한 개인 사업자 ${LEGAL_OPERATOR_NAME}이(가) 운영합니다. 약관 및 결제 문의는 ${LEGAL_CONTACT_EMAIL}로 연락해 주세요.`,
          "Ruum을 다운로드하거나 본 웹사이트를 이용하거나 Ruum Cloud AI 패스를 구매하면 본 약관에 동의하는 것으로 간주됩니다.",
        ],
      },
      {
        id: "open-source-boundary",
        heading: "2. 오픈소스 본체와 유료 클라우드 경계",
        paragraphs: [
          "Ruum 데스크톱 앱과 CLI 핵심 기능은 GPL-3.0-only 라이선스의 무료 오픈소스입니다. 로컬 디스크 분석, Docker 공간 확인, sudo 없는 원격 SSH 내보내기, Watchdog, 8개 도구 stdio MCP 서버, BYOK 및 로컬 CLI/ACP 에이전트를 무료로 사용할 수 있습니다.",
          "선택형 Ruum Cloud AI 서비스(호스팅 ruum-server 게이트웨이 및 권한 검증 백엔드)는 본 약관이 적용되는 별도의 유료 부가 서비스입니다. 웹사이트 소스(ruum-site)는 MIT 라이선스입니다.",
        ],
        links: [
          { label: "Ruum 소스 코드 (GPL-3.0-only)", href: RUUM_REPO_URL, external: true },
          { label: "ruum-site 소스 코드 (MIT)", href: RUUM_SITE_REPO_URL, external: true },
        ],
      },
      {
        id: "paddle-mor",
        heading: "3. 주문, 결제 및 Merchant of Record",
        paragraphs: [
          "주문 및 결제 처리는 온라인 리셀러인 Paddle.com이 수행합니다. Paddle.com은 Merchant of Record로서 세금(VAT/Sales Tax) 계산 및 납부, 인보이스/영수증 발급, 고객 문의, 환불을 처리합니다. 표시된 해외 통화 가격(USD, EUR, GBP, JPY, KRW)은 세금 포함가입니다.",
        ],
        links: [{ label: "Paddle Buyer Terms", href: PADDLE_BUYER_TERMS_URL, external: true }],
      },
      {
        id: "passes-and-cancellation",
        heading: "4. 일회성 패스, 갱신 및 해지",
        paragraphs: [
          "현재 Ruum Cloud Pro 패스는 자동 갱신이 없는 일회성 기간제 패스(30일 / 90일 / 365일)로 제공됩니다. 만료 후에도 로컬 기능과 BYOK/로컬 CLI는 계속 무료로 사용할 수 있습니다.",
          "향후 정기 구독이 도입되는 경우 결제 전에 결제 주기, 자동 갱신 조건, 가격 변경 안내를 명확히 표시합니다. 정기 구독은 영수증의 Paddle Customer Portal 또는 이메일 문의로 언제든 해지할 수 있으며, 남은 결제 기간까지 이용 가능합니다.",
        ],
      },
      {
        id: "fair-use",
        heading: "5. 공정 사용 정책 (FUP)",
        paragraphs: [
          "Ruum Cloud AI는 개인 워크스테이션의 디스크 정리 분석을 위해 설계되었습니다. 초과 요금이나 남용을 방지하기 위해 일/월 자동 초기화 예산 구간(정상 / 경량 모드 / 한도 도달)을 운영합니다.",
          "다음 행위는 금지됩니다.",
        ],
        bullets: [
          "자동화된 대량 트래픽 전송 또는 범용 API 프록시 용도로의 악용.",
          "리버스 엔지니어링, PoW 검사 및 속도 제한 우회, ruum-server 방해 행위.",
          "패스 권한, 교환 코드, 기기 자격 증명의 재판매·공유·재배포.",
          "위법한 목적의 사용.",
        ],
      },
      {
        id: "disk-safety",
        heading: "6. 디스크 정리 안전장치 및 면책 조항",
        paragraphs: [
          "Ruum은 Rust 코어에서 안전 가드를 강제합니다: 비파괴 스캔, 휴지통 우선 이동, OS·마운트 루트 무조건 차단, Docker 로컬 볼륨 읽기 전용 잠금, HostIdentity 검증 SSH 스크립트 내보내기, 명시적 사용자 승인(영구 삭제 및 변경형 MCP는 OS 네이티브 인증 필수).",
          "휴지통을 비우거나 영구 삭제하면 복구할 수 없습니다. 최종 정리 확인 전에 중요 데이터를 반드시 백업하세요.",
          '소프트웨어와 서비스는 "있는 그대로(AS IS)" 및 "이용 가능한 상태로(AS AVAILABLE)" 제공되며, 관련 법령이 허용하는 최대 범위 내에서 간접 손해나 데이터 손실에 대해 책임지지 않습니다.',
        ],
      },
      {
        id: "ip-and-changes",
        heading: "7. 지식재산권, 변경 및 연락처",
        paragraphs: [
          "오픈소스 코드의 권리는 각 라이선스(Ruum: GPL-3.0-only, ruum-site: MIT)를 따릅니다. 브랜드 자산과 클라우드 게이트웨이 운영 권한은 운영자에게 귀속됩니다.",
          "주요 변경 사항은 본 페이지 상단 시행일을 업데이트하여 고지합니다.",
          `문의: ${LEGAL_CONTACT_EMAIL}`,
        ],
      },
    ],
    relatedLinksHeading: "관련 정책 및 요금",
  },
  privacy: {
    metaTitle: "개인정보처리방침 — Ruum",
    metaDescription:
      "Ruum의 로컬 우선 원칙, 선택형 Ruum Cloud AI 최소 데이터 처리, 비식별 오류 텔레메트리, Paddle 결제 데이터 안내.",
    eyebrow: "법적 고지 · 개인정보처리방침",
    title: "개인정보처리방침",
    summary:
      "Ruum은 기본적으로 로컬 우선입니다. 기기에 남는 데이터, 선택형 클라우드 전송 범위 및 이용자 권리를 투명하게 공개합니다.",
    effectiveLabel: "시행일 / 최종 업데이트",
    effectiveDate: LEGAL_EFFECTIVE_DATE,
    tocTitle: "목차",
    facts: [
      { label: "데이터 관리 주체", value: `${LEGAL_OPERATOR_NAME} (${LEGAL_COUNTRY})` },
      { label: "기본 동작", value: "로컬 우선 (파일 트리 업로드 없음)" },
      { label: "결제 처리", value: "Paddle.com (MoR)", href: PADDLE_PRIVACY_URL },
      { label: "개인정보 문의", value: LEGAL_CONTACT_EMAIL, href: `mailto:${LEGAL_CONTACT_EMAIL}` },
    ],
    callout: {
      title: "결제 카드 정보 미보관",
      body: "개발자는 신용카드 번호, CVV, 은행 계좌 정보를 열람하거나 수집·저장하지 않습니다. 결제 및 세금 정보는 Paddle Privacy Policy에 따라 Paddle.com이 직접 처리합니다.",
      links: [{ label: "Paddle Privacy Policy 보기", href: PADDLE_PRIVACY_URL, external: true }],
    },
    sections: [
      {
        id: "local-first",
        heading: "1. 로컬 우선 약속",
        paragraphs: [
          "기본 로컬 모드에서 디스크 스캔 결과, 디렉터리 트리, 파일 이름, SSH 자격 증명 및 정리 기록은 사용자 기기에만 보관되며 개발자 서버로 전송되지 않습니다.",
          "BYOK API 키 또는 로컬 CLI/ACP 에이전트 사용 시 요청은 기기에서 선택한 제공업체로 직접 전송됩니다.",
        ],
      },
      {
        id: "cloud-ai",
        heading: "2. 선택형 Ruum Cloud AI 데이터",
        paragraphs: [
          "사용자가 Ruum Cloud AI를 직접 활성화하고 요청을 실행할 때에만 ruum-server가 최소한의 데이터를 처리합니다.",
        ],
        bullets: [
          "기기 등록 및 남용 방지: Ed25519 공개키, 도메인 분리 SHA-256으로 로컬 생성한 하드웨어/OS 앵커 해시(hw_anchor_hash, os_anchor_hash; MAC 주소는 수집하지 않음), PoW 상태, 15분 만료 JWT, 속도 제한 카운터 및 최소 감사 로그.",
          "클라우드 AI 추론: 분석을 실행한 경우에만 필요한 최소한의 비식별 디렉터리 요약 정보를 전송합니다. 자체 모델 학습에 사용하지 않으며, 상위 모델 처리는 각 제공업체의 API 정책을 따릅니다.",
          "권한 및 교환 코드 검증: 주문/패스 ID, 상태, 만료일, 등급, 구매 이메일(제공 시). 교환 코드는 평문이 아닌 HMAC-SHA256 해시로 저장합니다.",
        ],
      },
      {
        id: "telemetry-and-updates",
        heading: "3. 비식별 오류 텔레메트리 및 업데이트 확인",
        paragraphs: [
          `공식 릴리스 빌드는 전용 터널(${RUUM_SENTRY_TUNNEL_URL})을 통한 선택적 비식별 Sentry 오류 텔레메트리를 포함합니다. send_default_pii는 false로 설정되며, 로컬 경로와 자격 증명을 전송 전에 제거하고 취소·401/402 오류는 제외합니다. 크래시 및 AI 출력 파싱 오류 진단에만 사용됩니다. DSN이 없는 자체 빌드는 아무것도 전송하지 않습니다.`,
          `업데이트 확인은 서명된 릴리스 매니페스트를 가져오기 위해 ${RUUM_UPDATES_ORIGIN}에 연결합니다.`,
        ],
      },
      {
        id: "paddle-payments",
        heading: "4. Paddle 결제 데이터 처리",
        paragraphs: [
          "카드 번호나 CVV는 당사를 거치지 않습니다. 당사는 권한 부여 및 고객 지원을 위해 Paddle 웹훅으로부터 비민감 메타데이터(거래 ID, 상태, 패스 기간, 구매 이메일)만 수신합니다.",
        ],
        links: [{ label: "Paddle Privacy Policy", href: PADDLE_PRIVACY_URL, external: true }],
      },
      {
        id: "website-data",
        heading: "5. 웹사이트 로그, 저장소 및 쿠키",
        paragraphs: [
          `본 웹사이트(${SITE_ORIGIN})는 Cloudflare Workers에서 운영되며, 보안 및 안정성 목적으로 기본 접속 로그(IP, 요청 시간, User-Agent)가 기록될 수 있습니다.`,
          "제3자 광고·추적 쿠키는 사용하지 않습니다. 브라우저에는 테마(ruum-theme)와 언어(ruum-locale) 저장용 localStorage, 60초 릴리스 캐시용 sessionStorage(ruum-releases-api-v1)만 사용합니다. 폰트 로드를 위해 cdn.jsdelivr.net 및 fontsapi.zeoseven.com에 사전 연결합니다.",
        ],
      },
      {
        id: "retention-and-rights",
        heading: "6. 보관 기간",
        paragraphs: ["클라우드 데이터는 서비스 운영 및 법적 의무에 필요한 기간만 보관합니다."],
        bullets: [
          "속도 제한 및 최소 감사 로그: 통상 30~90일.",
          "비활성 기기 등록 및 만료된 PoW 기록: 주기적 정리 또는 삭제 요청 시 파기.",
          "결제·권한 메타데이터: 세무·회계 및 분쟁 대응에 필요한 기간 보관.",
        ],
      },
      {
        id: "contact-privacy",
        heading: "7. 이용자 권리 (GDPR / CCPA)",
        paragraphs: [
          "EU/UK GDPR 및 캘리포니아 CCPA 등 관련 법령에 따라 클라우드 개인정보 열람·정정·삭제를 요청할 수 있습니다.",
          `문의 및 요청: ${LEGAL_CONTACT_EMAIL} (본인 확인 후 30일 이내 답변).`,
        ],
      },
    ],
    relatedLinksHeading: "관련 정책 및 요금",
  },
  refund: {
    metaTitle: "환불 정책 (Refund Policy) — Ruum",
    metaDescription:
      "Paddle.com이 처리하는 Ruum Cloud Pro 패스의 14일 환불 정책, 신청 방법, 처리 기간 안내.",
    eyebrow: "법적 고지 · 환불 정책",
    title: "환불 정책",
    summary:
      "결제 전에 기기당 3회 무료 Ruum Cloud 체험을 제공합니다. 패스 구매 후 맞지 않으면 14일 이내에 환불을 요청할 수 있습니다.",
    effectiveLabel: "시행일 / 최종 업데이트",
    effectiveDate: LEGAL_EFFECTIVE_DATE,
    tocTitle: "목차",
    facts: [
      { label: "환불 가능 기간", value: "구매일로부터 14일 이내" },
      { label: "Merchant of Record", value: "Paddle.com", href: PADDLE_BUYER_TERMS_URL },
      { label: "평균 처리 기간", value: "카드 3~5영업일 (최대 10영업일)" },
      { label: "지원 이메일", value: LEGAL_CONTACT_EMAIL, href: `mailto:${LEGAL_CONTACT_EMAIL}` },
    ],
    callout: {
      title: "Paddle Buyer Terms 준수",
      body: "Paddle.com을 통해 결제된 주문은 Merchant of Record인 Paddle이 반품 및 환불을 처리하며, Paddle Buyer Terms 및 현지 소비자 보호법(EU/UK 14일 철회권 포함)을 따릅니다.",
      links: [{ label: "Paddle Buyer Terms 보기", href: PADDLE_BUYER_TERMS_URL, external: true }],
    },
    sections: [
      {
        id: "eligibility",
        heading: "1. 14일 환불 기간",
        paragraphs: [
          "최초 Ruum Cloud Pro 패스 구매(30일 / 90일 / 365일) 및 향후 정기 구독 도입 시 첫 결제일로부터 14일 이내에 환불을 요청할 수 있습니다.",
          "구매 전 모든 기기에서 무료 Ruum Cloud 분석 3회를 체험할 수 있으며, 로컬 기능·BYOK·로컬 CLI는 항상 무료입니다.",
        ],
      },
      {
        id: "how-to-request",
        heading: "2. 환불 신청 방법",
        paragraphs: ["아래 두 가지 방법 중 하나로 신청할 수 있습니다."],
        bullets: [
          "Paddle 영수증 이메일의 Customer Portal / 지원 링크에서 직접 신청.",
          `거래 ID(Transaction ID)와 구매 이메일을 적어 ${LEGAL_CONTACT_EMAIL}로 메일 발송.`,
        ],
      },
      {
        id: "timelines",
        heading: "3. 환불 처리 및 입금 기간",
        paragraphs: [
          "승인 시 원래 결제 수단으로 환불됩니다. 신용·체크카드는 통상 3~5영업일(카드사에 따라 최대 5~10영업일), PayPal은 통상 48시간 이내에 반영됩니다.",
        ],
      },
      {
        id: "cancellation",
        heading: "4. 자동 갱신 없음 및 해지 규칙",
        paragraphs: [
          "현재 Ruum Cloud Pro 패스는 일회성 결제이므로 만료 시 자동 갱신되지 않습니다.",
          "향후 정기 구독이 제공되면 해지 후 다음 주기 청구가 중단되며, 14일 이내 결제는 환불 요청이 가능하고 14일 경과 시 해당 주기 만료까지 이용할 수 있습니다.",
        ],
      },
      {
        id: "mor-alignment",
        heading: "5. Paddle Buyer Terms와의 일관성",
        paragraphs: [
          "본 정책은 현지 법령상 소비자 권리를 제한하지 않습니다. Paddle.com 결제 건은 Merchant of Record인 Paddle이 환불 및 결제 분쟁에 대한 최종 심사·처리 권한을 가집니다.",
          "반복적 구매-사용-환불 등 악용 시 환불이 거절될 수 있습니다.",
        ],
        links: [{ label: "Paddle Buyer Terms 확인", href: PADDLE_BUYER_TERMS_URL, external: true }],
      },
    ],
    relatedLinksHeading: "관련 정책 및 요금",
  },
};
