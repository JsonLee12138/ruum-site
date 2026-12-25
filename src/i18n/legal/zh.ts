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

export const zhLegal: LegalDictionary = {
  terms: {
    metaTitle: "服务条款（Terms of Service）— Ruum",
    metaDescription:
      "Ruum 开源软件与可选 Ruum Cloud AI 时长 Pass 的服务条款，含 Paddle.com Merchant of Record 声明、合理使用政策与磁盘清理安全免责条款。",
    eyebrow: "合规声明 · 服务条款",
    title: "服务条款",
    summary:
      "用直白语言说明 Ruum 开源客户端、可选 Ruum Cloud AI 时长 Pass 与 Paddle.com 结账流程之间的权利与边界。",
    effectiveLabel: "生效日期 / 最后更新",
    effectiveDate: LEGAL_EFFECTIVE_DATE,
    tocTitle: "本页目录",
    facts: [
      { label: "运营主体", value: `${LEGAL_OPERATOR_NAME}（个人 / 个体经营者）` },
      { label: "产品品牌", value: "Ruum", href: SITE_ORIGIN },
      { label: "所在国家/地区", value: LEGAL_COUNTRY },
      { label: "联系邮箱", value: LEGAL_CONTACT_EMAIL, href: `mailto:${LEGAL_CONTACT_EMAIL}` },
    ],
    callout: {
      title: "Paddle.com Merchant of Record 声明",
      body: "海外订单的结账流程由我们的在线转售商 Paddle.com 负责。Paddle.com 是所有海外订单的 Merchant of Record（名义商户），负责处理订单付款、全球税费（VAT / Sales Tax / JCT）、发票、客户咨询与退款事宜。通过 Paddle 的购买同时受 Paddle Buyer Terms 约束。",
      links: [{ label: "查看 Paddle Buyer Terms", href: PADDLE_BUYER_TERMS_URL, external: true }],
    },
    sections: [
      {
        id: "operator",
        heading: "1. 运营主体与适用范围",
        paragraphs: [
          `Ruum（${SITE_ORIGIN}）由个人开发者 ${LEGAL_OPERATOR_NAME}（Individual / Sole Proprietor，所在国家/地区：${LEGAL_COUNTRY}）运营。如有任何条款或账单疑问，请联系 ${LEGAL_CONTACT_EMAIL}。`,
          "下载使用 Ruum、访问本站点或购买可选的 Ruum Cloud AI 时长 Pass，即表示你同意遵守本服务条款。",
        ],
      },
      {
        id: "open-source-boundary",
        heading: "2. 开源本体与付费托管服务的边界",
        paragraphs: [
          "Ruum 桌面客户端与命令行工具核心功能遵循 GPL-3.0-only 协议永久免费开源。你可以免费使用全部本地分析、Docker 空间分析、免 sudo 远程 SSH 扫描导出、Watchdog 守护、8 工具 stdio MCP 服务，以及自带 API Key（BYOK）或本地 CLI / ACP Agents。",
          "可选的 Ruum Cloud AI 服务（基于托管网关 ruum-server 与权益校验后端）是独立提供的付费增值服务，适用本服务条款。本官网仓库（ruum-site）采用 MIT 协议开源。",
        ],
        links: [
          { label: "Ruum 源码（GPL-3.0-only）", href: RUUM_REPO_URL, external: true },
          { label: "ruum-site 源码（MIT）", href: RUUM_SITE_REPO_URL, external: true },
        ],
      },
      {
        id: "paddle-mor",
        heading: "3. 订单、计费与名义商户（Merchant of Record）",
        paragraphs: [
          "所有海外国际订单（USD、EUR、GBP、JPY、KRW）的下单流程由 Paddle.com 执行。Paddle.com 作为 Merchant of Record 负责支付处理、全球税费计算与代缴（所列海外价格均为含税价）、收据开具、账单咨询与退款处理，并受 Paddle Buyer Terms 约束。",
          "中国大陆地区用户可通过支付宝购买 CNY 计价时长 Pass，价格同样为含税一口价。",
        ],
        links: [{ label: "阅读 Paddle Buyer Terms", href: PADDLE_BUYER_TERMS_URL, external: true }],
      },
      {
        id: "passes-and-cancellation",
        heading: "4. 一次性时长 Pass、续费与取消规则",
        paragraphs: [
          "当前 Ruum Cloud Pro Pass 均采用一次性固定时长（30 天 / 90 天 / 365 天）出售，不会自动续费或静默扣款。Pass 到期后，Ruum 全部本地功能以及 BYOK / 本地 CLI 照常永久可用。",
          "若未来推出自动续费订阅，结账前会清晰展示计费周期、自动续费规则及价格变更通知方式。届时你可随时通过 Paddle Customer Portal（订单收据邮件内链接）或发送邮件至我们的支持邮箱取消，取消后权益保留至当前账期结束。",
        ],
      },
      {
        id: "fair-use",
        heading: "5. 合理使用政策（Fair Use Policy）",
        paragraphs: [
          "Ruum Cloud AI 面向个人工作站与开发机磁盘清理场景设计。为防止滥用并避免任何超额扣费，Pass 内置自动重置的日/月用量预算分级（正常 / 轻量模式 Light Mode / 达到上限）。",
          "使用本服务时，你同意不得：",
        ],
        bullets: [
          "发起自动化刷量请求、抓取响应，或将 Ruum Cloud AI 作为通用 API 代理对外转发。",
          "逆向攻击、绕过 PoW 校验、突破限流，或干扰 ruum-server 网关正常运行。",
          "转售、出租或共享 Pass 权益、兑换码及设备凭证。",
          "将本服务用于任何违法违规用途。",
        ],
      },
      {
        id: "disk-safety",
        heading: "6. 磁盘清理专项安全机制与免责条款",
        paragraphs: [
          "Ruum 在 Rust 核心层内置多重安全护栏：非破坏性扫描、默认移入系统废纸篓（Trash）、无条件拒绝操作系统目录与挂载点根路径、Docker 本地卷（Local Volumes）核心级只读锁、远程 SSH 严格只导出带 HostIdentity 校验的预览式脚本，以及所有写操作必须经人工显式确认（永久删除与写操作 MCP 需额外系统原生鉴权）。",
          "尽管如此，清空废纸篓或确认永久删除后数据将无法恢复。执行最终清理确认前，请务必确保重要文件已完成备份。",
          "软件与托管服务按「现状（AS IS）」和「可用状态（AS AVAILABLE）」提供，不附带任何明示或默示担保。在适用法律允许的最大范围内，运营主体不对因使用本软件或服务引发的间接损失、附带损失或数据丢失承担责任。",
        ],
      },
      {
        id: "ip-and-changes",
        heading: "7. 知识产权、条款更新与联系方式",
        paragraphs: [
          "开源代码权利仍分别受各自许可证约束（Ruum：GPL-3.0-only；ruum-site：MIT）。Ruum 品牌标识、视觉素材及托管云端网关运营权益归运营主体所有。",
          "如产品能力或法律要求发生变化，我们会更新本条款并同步修改页面顶部的生效日期。",
          `如需联系我们，请发送邮件至 ${LEGAL_CONTACT_EMAIL}。`,
        ],
      },
    ],
    relatedLinksHeading: "相关政策与定价",
  },
  privacy: {
    metaTitle: "隐私政策（Privacy Policy）— Ruum",
    metaDescription:
      "Ruum 的 Local-First 隐私承诺、可选 Ruum Cloud AI 最小化数据说明、脱敏 Sentry 遥测、Paddle 支付数据处理及官网存储说明。",
    eyebrow: "合规声明 · 隐私政策",
    title: "隐私政策",
    summary:
      "Ruum 默认坚持本地优先。本页逐项写明哪些数据永远留在你本机、哪些可选云端功能会发送什么，以及你如何行使用户权利。",
    effectiveLabel: "生效日期 / 最后更新",
    effectiveDate: LEGAL_EFFECTIVE_DATE,
    tocTitle: "本页目录",
    facts: [
      { label: "数据控制者", value: `${LEGAL_OPERATOR_NAME}（${LEGAL_COUNTRY}）` },
      { label: "默认模式", value: "Local-First（不上传本地文件树）" },
      { label: "海外支付处理", value: "Paddle.com（MoR）", href: PADDLE_PRIVACY_URL },
      { label: "隐私联系邮箱", value: LEGAL_CONTACT_EMAIL, href: `mailto:${LEGAL_CONTACT_EMAIL}` },
    ],
    callout: {
      title: "绝不接触或存储银行卡信息",
      body: "开发者不接触、不收集也不存储你的完整信用卡号、CVV 或银行密码等敏感支付凭据。所有海外结账、账单地址及税务信息均由 Paddle.com 作为 Merchant of Record 处理，受 Paddle Privacy Policy 约束。",
      links: [{ label: "查看 Paddle Privacy Policy", href: PADDLE_PRIVACY_URL, external: true }],
    },
    sections: [
      {
        id: "local-first",
        heading: "1. Local-First 核心承诺",
        paragraphs: [
          "在默认本地模式下，所有磁盘扫描结果、目录文件树、文件名、SSH 登录凭据与清理记录均严格保留在你的本机设备上，不会上传至开发者服务器。",
          "若你自行配置 BYOK Direct API 或本地 CLI / ACP Agents，请求会从你的设备直接发送给你选定的服务商或本地工具，受对应服务商政策约束。",
        ],
      },
      {
        id: "cloud-ai",
        heading: "2. 可选 Ruum Cloud AI 与授权数据说明",
        paragraphs: [
          "仅当你主动启用 Ruum Cloud AI 并触发操作时，ruum-server 才会处理以下最小化数据：",
        ],
        bullets: [
          "设备注册与防滥用：Ed25519 设备公钥、在本地加域前缀做 SHA-256 哈希生成的硬件与系统锚点去重标识（hw_anchor_hash 与 os_anchor_hash，严格不采集 MAC 地址）、PoW 防重放状态、15 分钟短期 JWT、限流计数及最小化审计日志。",
          "云端 AI 推理请求：仅当你主动点击托管分析时，将完成当次分析所需的最小化脱敏目录结构摘要发送至 Ruum Cloud AI 网关及上游模型服务商。数据仅用于当次推理，不用于训练我们自有模型；上游处理遵循相应模型服务商 API 政策。",
          "权益与兑换码校验：仅保存开通权益所需的订单/Pass ID、状态、到期时间、权益等级及联系邮箱；兑换码采用 HMAC-SHA256 哈希存储，不保存明文。",
        ],
      },
      {
        id: "telemetry-and-updates",
        heading: "3. 官方发行版脱敏诊断遥测与更新检查",
        paragraphs: [
          `官方发布的 Ruum 二进制默认集成可选的脱敏 Sentry 错误遥测，经由我们的专属隧道（${RUUM_SENTRY_TUNNEL_URL}）发送。遥测关闭默认 PII 采集（send_default_pii=false），在离开本机前强制清洗本地路径与凭据，并过滤用户取消、HTTP 401/402 等常规噪声，仅用于排查崩溃与 AI 输出解析故障。未配置 DSN 的自编译构建零遥测上报。`,
          `自动更新检查会访问 ${RUUM_UPDATES_ORIGIN} 获取签名发行清单与安装包，仅在传输层短暂处理标准 HTTP 元数据（如 IP 与客户端版本号）。`,
        ],
      },
      {
        id: "paddle-payments",
        heading: "4. Paddle 支付数据处理声明",
        paragraphs: [
          "开发者不接触、不收集、不存储用户的信用卡号、CVV 或银行卡密码。海外订单支付、账单地址与全球税务信息全部由 Paddle.com 处理。",
          "我们仅通过 Paddle Webhook 接收非敏感的交易与权益状态元数据（交易 ID、状态、Pass 时长及购买邮箱），用于开通权益、续费管理与客户支持。",
        ],
        links: [{ label: "阅读 Paddle Privacy Policy", href: PADDLE_PRIVACY_URL, external: true }],
      },
      {
        id: "website-data",
        heading: "5. 官网自身日志、本地存储与 Cookie",
        paragraphs: [
          `本官网（${SITE_ORIGIN}）部署于 Cloudflare Workers（静态资源 + 缓存发布接口）。托管平台可能产生基础安全访问日志（如 IP、请求时间与 User-Agent）。`,
          "本站不使用任何第三方跨站广告或追踪 Cookie。浏览器端仅使用 localStorage 保存主题偏好（ruum-theme）与语言选择（ruum-locale），并使用 sessionStorage（ruum-releases-api-v1）短时缓存 60 秒发布列表。页面另预连接字体 CDN（cdn.jsdelivr.net 与 fontsapi.zeoseven.com）。",
        ],
      },
      {
        id: "retention-and-rights",
        heading: "6. 数据保留周期",
        paragraphs: ["云端数据仅在提供服务及履行法定义务所需期间内保留："],
        bullets: [
          "限流与最小化运行审计日志：一般保留 30 至 90 天。",
          "失效设备注册与过期 PoW 记录：定期清理或应用户请求删除。",
          "账单与权益元数据：按税务、财务对账及争议处理要求保留必要期限。",
        ],
      },
      {
        id: "contact-privacy",
        heading: "7. 你的数据权利（GDPR / CCPA）",
        paragraphs: [
          "根据你所在法域（包括欧盟/英国 GDPR 及加州 CCPA），你享有知情、访问、更正及请求删除相关云端个人数据的权利。",
          `如需办理上述请求，请发邮件至 ${LEGAL_CONTACT_EMAIL}，我们会在核验归属后的 30 天内回复处理。`,
        ],
      },
    ],
    relatedLinksHeading: "相关政策与定价",
  },
  refund: {
    metaTitle: "退款政策（Refund Policy）— Ruum",
    metaDescription:
      "Ruum Cloud Pro Pass 的 14 天退款政策说明，包含申请路径、原路退回时效与 Paddle Buyer Terms 一致性声明。",
    eyebrow: "合规声明 · 退款政策",
    title: "退款政策",
    summary:
      "付费前每台设备都享有 3 次免费 Ruum Cloud 体验。如果购买 Pass 后觉得不合适，可在 14 天内申请退款。",
    effectiveLabel: "生效日期 / 最后更新",
    effectiveDate: LEGAL_EFFECTIVE_DATE,
    tocTitle: "本页目录",
    facts: [
      { label: "退款窗口期", value: "购买后 14 个自然日内" },
      { label: "海外名义商户", value: "Paddle.com", href: PADDLE_BUYER_TERMS_URL },
      { label: "通常退回时效", value: "卡 3–5 个工作日（最长 10 个）" },
      { label: "支持邮箱", value: LEGAL_CONTACT_EMAIL, href: `mailto:${LEGAL_CONTACT_EMAIL}` },
    ],
    callout: {
      title: "与 Paddle Buyer Terms 保持一致",
      body: "对于通过 Paddle.com 完成的海外订单，Paddle 作为 Merchant of Record 负责退货与退款处理，并遵循 Paddle Buyer Terms 及各地强制性消费者保护法规（包括欧盟/英国 14 天法定撤回权）。",
      links: [{ label: "查看 Paddle Buyer Terms", href: PADDLE_BUYER_TERMS_URL, external: true }],
    },
    sections: [
      {
        id: "eligibility",
        heading: "1. 适用范围与 14 天退款窗口",
        paragraphs: [
          "首次购买 Ruum Cloud Pro Pass（30 天 / 90 天 / 365 天）以及未来可能推出的首次订阅付款，均享有自付款日起 14 个自然日内的退款申请窗口。",
          "建议购买前先使用每台设备自带的 3 次免费 Ruum Cloud 体验确认效果。本地开源核心功能、BYOK 与本地 CLI / ACP Agents 永久免费，无需任何付费。",
        ],
      },
      {
        id: "how-to-request",
        heading: "2. 申请退款方式",
        paragraphs: ["你可以通过以下任一方式发起申请："],
        bullets: [
          "通过 Paddle 订单收据邮件中的自助入口 / Customer Portal 直接提交退款申请。",
          `发送邮件至 ${LEGAL_CONTACT_EMAIL}，附上订单号（Transaction ID）与购买邮箱，我们会协助配合 Paddle 处理。`,
        ],
      },
      {
        id: "timelines",
        heading: "3. 处理与原路退回时效",
        paragraphs: [
          "退款经审核通过后将原路退回至原支付方式。信用卡/借记卡一般 3–5 个工作日到账，视发卡行结算速度最长可能需要 5–10 个工作日；PayPal 一般在 48 小时内到账。",
        ],
      },
      {
        id: "cancellation",
        heading: "4. 到期不续费与取消规则",
        paragraphs: [
          "当前 Ruum Cloud Pro Pass 均为一次性时长购买，到期后不会自动续费或继续扣款。",
          "若未来支持自动续费订阅，取消后下个周期将不再扣费；已生效周期在 14 天内可按本政策申请退款，超过 14 天则可继续使用至当前账期结束。",
        ],
      },
      {
        id: "mor-alignment",
        heading: "5. 与 Paddle Buyer Terms 一致性说明",
        paragraphs: [
          "本政策不限制你在当地法律下享有的法定消费者权利。对于通过 Paddle.com 成交的订单，Paddle 作为 Merchant of Record 拥有退款、拒付及支付争议的最终审核与处理权。",
          "对于恶意或欺诈性退款（例如反复购买—重度使用—退款），我们及 Paddle 保留拒绝处理的权利。",
        ],
        links: [{ label: "阅读 Paddle Buyer Terms", href: PADDLE_BUYER_TERMS_URL, external: true }],
      },
    ],
    relatedLinksHeading: "相关政策与定价",
  },
};
