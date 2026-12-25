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

export const jaLegal: LegalDictionary = {
  terms: {
    metaTitle: "利用規約（Terms of Service）— Ruum",
    metaDescription:
      "Ruum オープンソース版および任意オプション Ruum Cloud AI パスの利用規約。Paddle.com Merchant of Record 表記、フェアユース方針、安全免責を含みます。",
    eyebrow: "法的情報 · 利用規約",
    title: "利用規約",
    summary:
      "オープンソースの Ruum アプリ、任意の Ruum Cloud AI パス、および Paddle.com 経由での購入に関する規約です。",
    effectiveLabel: "発効日 / 最終更新日",
    effectiveDate: LEGAL_EFFECTIVE_DATE,
    tocTitle: "目次",
    facts: [
      { label: "運営者", value: `${LEGAL_OPERATOR_NAME}（個人事業主）` },
      { label: "製品", value: "Ruum", href: SITE_ORIGIN },
      { label: "国・地域", value: LEGAL_COUNTRY },
      { label: "連絡先", value: LEGAL_CONTACT_EMAIL, href: `mailto:${LEGAL_CONTACT_EMAIL}` },
    ],
    callout: {
      title: "Merchant of Record に関する記載",
      body: "当社製品の注文手続きはオンライン再販業者である Paddle.com が行います。Paddle.com はすべての注文における Merchant of Record（記録上の販売者）として、カスタマーサポート問い合わせおよび返品・返金対応を行います。購入には Paddle Buyer Terms も適用されます。",
      links: [{ label: "Paddle Buyer Terms を読む", href: PADDLE_BUYER_TERMS_URL, external: true }],
    },
    sections: [
      {
        id: "operator",
        heading: "1. 運営者および適用範囲",
        paragraphs: [
          `Ruum（${SITE_ORIGIN}）は、${LEGAL_COUNTRY}を拠点とする個人事業主 ${LEGAL_OPERATOR_NAME} が運営しています。規約や購入に関するお問い合わせは ${LEGAL_CONTACT_EMAIL} までご連絡ください。`,
          "Ruum のダウンロード、本サイトの利用、または任意の Ruum Cloud AI パスの購入をもって本規約に同意したものとみなされます。",
        ],
      },
      {
        id: "open-source-boundary",
        heading: "2. オープンソース本体と有料クラウドの境界",
        paragraphs: [
          "Ruum デスクトップアプリおよび CLI の主要機能は GPL-3.0-only の無料オープンソースです。ローカル解析、Docker 容量検査、sudo 不要のリモート SSH エクスポート、Watchdog、8 ツール stdio MCP サーバー、および BYOK / ローカル CLI・ACP エージェントは無料で利用できます。",
          "任意の Ruum Cloud AI サービス（ホスト型 ruum-server ゲートウェイおよび利用権限確認基盤）は、本規約の対象となる別個の有料アドオンです。本サイト（ruum-site）は MIT ライセンスで公開されています。",
        ],
        links: [
          { label: "Ruum ソースコード（GPL-3.0-only）", href: RUUM_REPO_URL, external: true },
          { label: "ruum-site ソースコード（MIT）", href: RUUM_SITE_REPO_URL, external: true },
        ],
      },
      {
        id: "paddle-mor",
        heading: "3. 注文・請求・Merchant of Record",
        paragraphs: [
          "注文処理はオンライン再販業者である Paddle.com が実施します。Paddle.com は Merchant of Record として、決済処理、消費税・VAT・Sales Tax の計算および納付、領収書発行、カスタマーサポート、返品・返金を担当します。表示価格（USD / EUR / GBP / JPY / KRW）は税込です。",
        ],
        links: [{ label: "Paddle Buyer Terms", href: PADDLE_BUYER_TERMS_URL, external: true }],
      },
      {
        id: "passes-and-cancellation",
        heading: "4. 買い切りパス・更新・解約",
        paragraphs: [
          "現在 Ruum Cloud Pro パスは買い切りの期間パス（30 日 / 90 日 / 365 日）として提供されており、自動更新は行われません。期限終了後もローカル機能・BYOK・ローカル CLI は引き続き利用できます。",
          "将来的に定期購読プランを提供する場合は、請求サイクル、更新条件、価格変更通知をチェックアウト前に明示します。定期購読は Paddle Customer Portal またはメール連絡でいつでも解約でき、支払済み期間の終了まで利用可能です。",
        ],
      },
      {
        id: "fair-use",
        heading: "5. フェアユースポリシー（FUP）",
        paragraphs: [
          "Ruum Cloud AI は個人の開発マシンでのディスク整理を想定しています。想定外の超過請求や乱用を防ぐため、日次・月次の自動リセット型予算ゾーン（通常 / 軽量モード / 上限到達）を設けています。",
          "以下の行為を禁止します。",
        ],
        bullets: [
          "自動化された大量リクエストや、汎用 API プロキシとしての転用。",
          "リバースエンジニアリング、PoW 検証やレート制限の回避、ruum-server への妨害。",
          "パス権限、引換コード、デバイス認証情報の転売・共有・再配布。",
          "違法な目的での利用。",
        ],
      },
      {
        id: "disk-safety",
        heading: "6. ディスク整理の安全設計と免責",
        paragraphs: [
          "Ruum は Rust コアで安全ガードを強制しています：非破壊スキャン、ゴミ箱移動の標準化、OS・マウントルート拒否、Docker ローカルボリュームの読み取り専用ロック、HostIdentity 検証付き SSH スクリプト出力、明示的な人間承認（完全削除・変更系 MCP には OS ネイティブ認証）。",
          "それでもゴミ箱を空にした後や完全削除後の復旧は不可能です。削除を実行する前に重要なデータのバックアップを行ってください。",
          "本ソフトウェアおよびクラウドサービスは「現状有姿（AS IS）」「提供可能な状態（AS AVAILABLE）」で提供され、適用法で許容される最大限の範囲で間接損害やデータ損失に対する責任を負いません。",
        ],
      },
      {
        id: "ip-and-changes",
        heading: "7. 知的財産・改定・連絡先",
        paragraphs: [
          "オープンソースコードの権利は各ライセンス（Ruum：GPL-3.0-only、ruum-site：MIT）に従います。ブランド資産およびホスト型ゲートウェイ運営権は運営者に帰属します。",
          "重要な改定がある場合は発効日を更新して反映します。",
          `お問い合わせ：${LEGAL_CONTACT_EMAIL}`,
        ],
      },
    ],
    relatedLinksHeading: "関連ポリシー・料金",
  },
  privacy: {
    metaTitle: "プライバシーポリシー — Ruum",
    metaDescription:
      "Ruum のローカルファースト方針、任意の Ruum Cloud AI の最小データ収集、匿名化テレメトリ、Paddle 決済データの取り扱いについて。",
    eyebrow: "法的情報 · プライバシーポリシー",
    title: "プライバシーポリシー",
    summary:
      "Ruum は標準でローカルファーストです。端末に残る情報、任意クラウド機能で送信される情報、および利用者の権利を明示します。",
    effectiveLabel: "発効日 / 最終更新日",
    effectiveDate: LEGAL_EFFECTIVE_DATE,
    tocTitle: "目次",
    facts: [
      { label: "データ管理者", value: `${LEGAL_OPERATOR_NAME}（${LEGAL_COUNTRY}）` },
      { label: "標準動作", value: "ローカルファースト（ファイル一覧は送信なし）" },
      { label: "決済処理", value: "Paddle.com（MoR）", href: PADDLE_PRIVACY_URL },
      { label: "窓口メール", value: LEGAL_CONTACT_EMAIL, href: `mailto:${LEGAL_CONTACT_EMAIL}` },
    ],
    callout: {
      title: "クレジットカード情報は保持しません",
      body: "開発者はクレジットカード番号・CVV・銀行情報を閲覧・収集・保存しません。決済・請求先住所・税務情報はすべて Paddle.com が Paddle Privacy Policy に基づき処理します。",
      links: [{ label: "Paddle Privacy Policy", href: PADDLE_PRIVACY_URL, external: true }],
    },
    sections: [
      {
        id: "local-first",
        heading: "1. ローカルファーストの約束",
        paragraphs: [
          "標準のローカルモードでは、スキャン結果、ディレクトリ構造、ファイル名、SSH 認証情報、整理履歴は端末内にとどまり、開発者のサーバーへは送信されません。",
          "BYOK の API キーやローカル CLI・ACP エージェントを利用した場合、リクエストは端末から選択先のプロバイダへ直接送信されます。",
        ],
      },
      {
        id: "cloud-ai",
        heading: "2. 任意の Ruum Cloud AI に関するデータ",
        paragraphs: [
          "利用者が Ruum Cloud AI を明示的に有効化し操作を実行した場合に限り、ruum-server は最小限のデータを処理します。",
        ],
        bullets: [
          "デバイス登録・不正防止：Ed25519 公開鍵、ドメイン分離 SHA-256 でローカル生成したハードウェア・OS ハッシュ（hw_anchor_hash / os_anchor_hash、MAC アドレスは収集しません）、PoW 状態、15 分有効の JWT、レート制限、最小監査ログ。",
          "クラウド AI 推論：ユーザーが分析を起動した際のみ、必要な最小限のマスク済みディレクトリ要約を送信します。自社モデルの学習には使用しません（上流モデルの保持方針は各事業者の API 規約に従います）。",
          "利用権限・引換コード確認：注文・パス ID、ステータス、有効期限、ティア、購入メール（提供時）。引換コードは HMAC-SHA256 ハッシュとして保存します。",
        ],
      },
      {
        id: "telemetry-and-updates",
        heading: "3. 匿名化エラーテレメトリと更新確認",
        paragraphs: [
          `公式リリースビルドには、専用トンネル（${RUUM_SENTRY_TUNNEL_URL}）経由の匿名化 Sentry テレメトリが含まれます。send_default_pii は false に固定され、ローカルパスや認証情報を送信前に削除し、キャンセルや 401/402 を除外します。目的はクラッシュおよび AI 出力解析エラーの修正に限られます。DSN 未設定の自前ビルドは一切送信しません。`,
          `更新確認は ${RUUM_UPDATES_ORIGIN} へ接続し、署名付きマニフェストを取得します。`,
        ],
      },
      {
        id: "paddle-payments",
        heading: "4. Paddle による決済データ処理",
        paragraphs: [
          "決済カード情報・CVV は当社サーバーを通過しません。Paddle Webhook からは利用権限付与およびサポートに必要な非機密メタデータ（取引 ID、状態、期間、購入メール）のみを受け取ります。",
        ],
        links: [{ label: "Paddle Privacy Policy", href: PADDLE_PRIVACY_URL, external: true }],
      },
      {
        id: "website-data",
        heading: "5. Web サイトのログ・ストレージ・Cookie",
        paragraphs: [
          `本サイト（${SITE_ORIGIN}）は Cloudflare Workers 上で動作し、ホスティング基盤がセキュリティ目的の基本ログ（IP、時刻、User-Agent）を記録する場合があります。`,
          "第三者の広告・トラッキング Cookie は使用しません。ブラウザではテーマ（ruum-theme）と言語設定（ruum-locale）に localStorage、リリース情報の一時キャッシュ（ruum-releases-api-v1）に sessionStorage のみを使用します。フォント配信のため cdn.jsdelivr.net および fontsapi.zeoseven.com へ接続します。",
        ],
      },
      {
        id: "retention-and-rights",
        heading: "6. 保存期間",
        paragraphs: ["クラウドデータは運用および法的義務に必要な期間に限り保持します。"],
        bullets: [
          "レート制限および最小監査ログ：通常 30〜90 日。",
          "非アクティブなデバイス登録・期限切れ PoW：定期削除または依頼に応じて削除。",
          "請求・権限メタデータ：税務・会計および紛争対応に必要な期間保持。",
        ],
      },
      {
        id: "contact-privacy",
        heading: "7. 利用者の権利（GDPR / CCPA）",
        paragraphs: [
          "適用法令（EU/UK GDPR や米国カリフォルニア州 CCPA など）に基づき、保有するクラウド個人データの開示・訂正・削除を請求できます。",
          `請求窓口：${LEGAL_CONTACT_EMAIL}（本人確認後 30 日以内に回答します）。`,
        ],
      },
    ],
    relatedLinksHeading: "関連ポリシー・料金",
  },
  refund: {
    metaTitle: "返金ポリシー（Refund Policy）— Ruum",
    metaDescription:
      "Paddle.com が処理する Ruum Cloud Pro パスの 14 日間返金ポリシー、申請手順、返金所要日数のご案内。",
    eyebrow: "法的情報 · 返金ポリシー",
    title: "返金ポリシー",
    summary:
      "購入前に 3 回の無料クラウド体験が可能です。パス購入後に合わないと感じた場合は、14 日以内に返金を申請できます。",
    effectiveLabel: "発効日 / 最終更新日",
    effectiveDate: LEGAL_EFFECTIVE_DATE,
    tocTitle: "目次",
    facts: [
      { label: "返金申請期間", value: "購入日から 14 日以内" },
      { label: "Merchant of Record", value: "Paddle.com", href: PADDLE_BUYER_TERMS_URL },
      { label: "返金目安", value: "カード 3〜5 営業日（最大 10 営業日）" },
      { label: "窓口メール", value: LEGAL_CONTACT_EMAIL, href: `mailto:${LEGAL_CONTACT_EMAIL}` },
    ],
    callout: {
      title: "Paddle Buyer Terms との整合性",
      body: "Paddle.com 経由の注文は Merchant of Record である Paddle が返品・返金対応を管轄し、Paddle Buyer Terms および各国の消費者保護法（EU/UK の 14 日間撤回権を含む）に従って処理されます。",
      links: [{ label: "Paddle Buyer Terms", href: PADDLE_BUYER_TERMS_URL, external: true }],
    },
    sections: [
      {
        id: "eligibility",
        heading: "1. 14 日間返金ウィンドウ",
        paragraphs: [
          "初回の Ruum Cloud Pro パス（30 日 / 90 日 / 365 日）および将来定期購読が提供された場合の初回決済は、購入日から 14 暦日以内に返金申請できます。",
          "各デバイスには購入前に試せる 3 回分の無料クラウド分析が付与されます。ローカル機能・BYOK・ローカル CLI は完全無料です。",
        ],
      },
      {
        id: "how-to-request",
        heading: "2. 返金の申請方法",
        paragraphs: ["以下のいずれかの方法でご申請ください。"],
        bullets: [
          "Paddle から届く領収書メール内の Customer Portal / サポートリンクから直接申請。",
          `取引 ID（Transaction ID）と購入時のメールアドレスを添えて ${LEGAL_CONTACT_EMAIL} へご連絡。`,
        ],
      },
      {
        id: "timelines",
        heading: "3. 処理と着金までの目安",
        paragraphs: [
          "承認後、元の決済手段へ返金されます。クレジットカード・デビットカードは通常 3〜5 営業日（発行会社により最大 5〜10 営業日）、PayPal は通常 48 時間以内が目安です。",
        ],
      },
      {
        id: "cancellation",
        heading: "4. 自動更新なし・解約ルール",
        paragraphs: [
          "現在の Ruum Cloud Pro パスは買い切りのため自動更新されません。",
          "将来的に定期購読を導入した場合、解約すると次回以降の請求が停止します。14 日以内は返金申請でき、14 日超過後は現在期間の終了まで利用できます。",
        ],
      },
      {
        id: "mor-alignment",
        heading: "5. Paddle Buyer Terms との一致",
        paragraphs: [
          "本ポリシーは法律上の消費者権利を制限するものではありません。Paddle.com 決済分については、Merchant of Record である Paddle が返金・チャージバック・紛争処理の最終判断権を有します。",
          "不正または反復的な返金請求はお断りする場合があります。",
        ],
        links: [
          { label: "Paddle Buyer Terms を確認", href: PADDLE_BUYER_TERMS_URL, external: true },
        ],
      },
    ],
    relatedLinksHeading: "関連ポリシー・料金",
  },
};
