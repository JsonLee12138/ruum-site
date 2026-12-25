import type { PricingCopy } from "./types";

export const jaPricing: PricingCopy = {
  meta: {
    title: "料金プラン — Ruum & Ruum Cloud AI パス",
    description:
      "Ruum 本体・CLI・MCP・BYOK は GPL-3.0-only の無料オープンソース。任意の買い切り型 Ruum Cloud AI パスは税込・自動更新なし。",
  },
  hero: {
    eyebrow: "誠実な料金 · 自動更新なし",
    titleLine1: "本体は永久 ¥0。",
    titleLine2: "課金はホスト型 AI だけ。",
    subtitle:
      "ルールは単純です。手持ちの API キーやローカル CLI があるなら、支払う必要はありません。設定不要のクラウド分析を使いたい時だけ、買い切りの期間パスを選んでください。",
    badges: ["自動更新なし", "税込価格", "無料クラウド体験 3 回", "14 日間返金ポリシー"],
  },
  currencySelector: {
    label: "地域・通貨",
    paddleHint: "決済・領収書・消費税 / VAT / Sales Tax の処理は Paddle.com（MoR）が担当します。",
    alipayHint: "",
    autoRegionHint:
      "検出された地域に合わせた税込価格を表示しています。最終的な決済通貨は Ruum アプリ内のチェックアウトで確認できます。",
    taxInclusiveBadge: "税込",
  },
  freeCard: {
    badge: "無料 · GPL-3.0-ONLY",
    title: "オープンソースコア",
    price: "¥0",
    cadence: "永久無料 · アカウント不要",
    description:
      "ドライブ可視化、Docker 容量検査、SSH 診断、MCP 連携、自分の API キーやローカル CLI の利用まで制限なく使えます。",
    highlights: [
      "ネイティブ GPUI ツリーマップ・Windows NTFS MFT 直接読み取り",
      "ローカルボリュームを読み取り専用保護する Docker エクスプローラー",
      "sudo 不要リモート SSH スキャン & HostIdentity 検証スクリプト",
      "O(1) Watchdog & 8 ツール stdio MCP サーバー",
      "BYOK（OpenAI / Anthropic / Gemini）& ローカル CLI / ACP",
      "購入前に試せる Ruum Cloud AI 無料体験 3 回 / デバイス",
    ],
    cta: "Ruum を無料ダウンロード",
  },
  proSection: {
    badge: "任意アドオン · 買い切りパス",
    title: "Ruum Cloud Pro パス",
    subtitle:
      "API キー管理も自動更新の心配もありません。期限が来ても課金されず、ローカル機能はそのまま使い続けられます。",
    recommendedTag: "おすすめ",
    oneTimeTag: "買い切り期間パス",
    savePrefix: "お得",
    perMonthSuffix: "/月",
    passLabels: {
      30: "30 日パス",
      90: "90 日パス",
      365: "365 日パス",
    },
    passNotes: {
      30: "大掃除やホスト型ルーティングのお試しに。",
      90: "四半期分のキャッシュと Docker 増加をカバー。",
      365: "1 年通して使うなら月額換算が最安。",
    },
    ctaLabel: "Ruum で始める",
    ctaSubnote:
      "ダウンロード後、設定 › AI › Ruum Cloud から無料体験 3 回、パス有効化、引換コード入力が行えます。",
    deliveryTitle: "有効化の流れ",
    deliverySteps: [
      "macOS / Windows / Linux に Ruum をインストール。",
      "設定 › AI › Ruum Cloud を開き、まずは 3 回の無料体験を実行。",
      "30 / 90 / 365 日パスを購入または引換コード（RUUM-XXXX-XXXX-XXXX）を入力。",
    ],
  },
  comparison: {
    heading: "無料の範囲とパスで追加されること",
    featureCol: "機能",
    freeCol: "無料オープンソース（¥0）",
    proCol: "Ruum Cloud Pro パス",
    rows: [
      {
        feature: "GPUI ツリーマップ & Explore 検索（Cmd/Ctrl+F）",
        freeValue: "含む",
        proValue: "含む",
      },
      { feature: "Docker 容量検査 + ボリュームロック", freeValue: "含む", proValue: "含む" },
      { feature: "sudo 不要 SSH & 削除スクリプト出力", freeValue: "含む", proValue: "含む" },
      { feature: "ネイティブ掃除（pnpm/uv/npm/pip/go/bun）", freeValue: "含む", proValue: "含む" },
      { feature: "O(1) Watchdog & 8 ツール stdio MCP", freeValue: "含む", proValue: "含む" },
      { feature: "BYOK API（OpenAI / Anthropic / Gemini）", freeValue: "含む", proValue: "含む" },
      {
        feature: "ローカル CLI / ACP（Claude / Codex / Cursor…）",
        freeValue: "含む",
        proValue: "含む",
      },
      {
        feature: "Ruum Cloud AI ゲートウェイ（Auto 選択）",
        freeValue: "3 回無料体験",
        proValue: "30 / 90 / 365 日",
      },
      { feature: "キー管理とモデル運用", freeValue: "ご自身で管理", proValue: "Ruum が運用" },
      { feature: "自動更新", freeValue: "なし", proValue: "なし（買い切り）" },
    ],
  },
  morBox: {
    eyebrow: "MERCHANT OF RECORD · 税込表示",
    title: "決済・領収書・各国の税金は Paddle.com が処理します。",
    body: "注文処理はオンライン再販業者 Paddle.com が実施します。Paddle.com は Merchant of Record として支払い、消費税 / VAT / Sales Tax、領収書発行、返金対応を担当します。USD / EUR / GBP / JPY / KRW の表示価格はすべて税込です。",
    linksLabel: {
      terms: "利用規約",
      privacy: "プライバシーポリシー",
      refund: "返金ポリシー（14 日）",
      paddleTerms: "Paddle Buyer Terms",
    },
  },
  fup: {
    eyebrow: "「無制限 AI」とは書きません",
    title: "透明なフェアユースポリシー（FUP）",
    body: "クラウド推論には実費がかかります。無制限と偽って裏で品質を落とす代わりに、設定画面で 3 段階の予算ゾーンを明示します。",
    zones: [
      {
        label: "NORMAL",
        title: "フル Auto ルーティング",
        detail: "日常のワークステーションやサーバー整理に十分な標準予算。",
      },
      {
        label: "LIGHT MODE",
        title: "軽量モードへ切替",
        detail: "一時的な高負荷時は軽量モデルで継続し、追加料金は発生しません。",
      },
      {
        label: "LIMIT REACHED",
        title: "次期間で自動リセット",
        detail: "超過請求ゼロ。BYOK とローカル CLI はいつでも利用できます。",
      },
    ],
  },
  faq: {
    eyebrow: "率直な回答",
    title: "購入前によくある質問",
    items: [
      {
        question: "なぜサブスクではなく買い切りパスなのですか？",
        answer:
          "ディスク整理は毎日均等に起きるものではなく、Docker やエージェント作業後に急に必要になるためです。自動更新の不安をなくす形にしました。",
      },
      {
        question: "既に Claude Code や API キーを持っています。必要ですか？",
        answer:
          "多くの方には不要です。そのまま Ruum に接続して ¥0 で使えます。キー管理を省きたい方向けのオプションです。",
      },
      {
        question: "パス期限が切れたらどうなりますか？",
        answer: "追加請求は一切なく、ローカル解析・Docker・SSH・MCP・BYOK は永久に動作し続けます。",
      },
      {
        question: "税金は含まれますか？返金は可能ですか？",
        answer:
          "はい。Paddle 対応通貨（USD / EUR / GBP / JPY / KRW）はすべて税込です。初回購入は 14 日間返金ポリシーの対象です。",
      },
      {
        question: "ファイルの中身はクラウドに送信されますか？",
        answer:
          "いいえ。標準のローカルモードでは端末外へ一切出ません。クラウド分析時も最小限のマスク済みディレクトリ要約のみを送信します。",
      },
    ],
  },
};
