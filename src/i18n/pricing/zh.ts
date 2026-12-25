import type { PricingCopy } from "./types";

export const zhPricing: PricingCopy = {
  meta: {
    title: "定价（Pricing）— Ruum 与可选 Ruum Cloud AI Pass",
    description:
      "Ruum 桌面端、CLI、MCP 与自带 API Key 永久免费开源（GPL-3.0-only）。可选 Ruum Cloud AI 一次性时长 Pass 含税一口价，无自动续费。",
  },
  hero: {
    eyebrow: "诚实定价 · 无自动续费",
    titleLine1: "核心软件永久 ¥0。",
    titleLine2: "只为免配置托管 AI 付费。",
    subtitle:
      "规则很简单：如果你已经有 API Key 或本地 AI CLI，一分钱都不用花。只有当你不想管理密钥、想打开即用托管模型分析时，再按需买一张一次性时长 Pass。",
    badges: ["绝无自动续费", "全部含税一口价", "含 3 次免费体验", "14 天退款窗口"],
  },
  currencySelector: {
    label: "计价地区与币种",
    paddleHint: "海外订单结账、发票与全球税费（VAT / Sales Tax / JCT）由 Paddle.com（MoR）处理。",
    alipayHint: "中国大陆地区支持支付宝一次性购买，价格已含税费。",
    autoRegionHint: "已按当前地区自动展示含税价格，最终结算币种以 Ruum 应用内结账页为准。",
    taxInclusiveBadge: "已含税",
  },
  freeCard: {
    badge: "免费 · GPL-3.0-ONLY",
    title: "开源核心版",
    price: "¥0",
    cadence: "永久免费 · 无需注册账号",
    description:
      "完整包含本地磁盘可视化、Docker 安全清理、远程 SSH 导出与 MCP 服务，支持自带 Key（BYOK）或本地 CLI/ACP。",
    highlights: [
      "原生 GPUI 树状图与 Windows NTFS MFT 极速直读",
      "Docker 空间分析与本地卷（Local Volumes）核心只读锁",
      "免 sudo 远程 SSH 扫描与 HostIdentity 校验导出脚本",
      "O(1) Watchdog 守护与 8 工具无头 stdio MCP 服务",
      "BYOK（OpenAI / Anthropic / Gemini）与本地 CLI / ACP Agents",
      "每台设备附赠 3 次 Ruum Cloud AI 免费体验，满意再决定",
    ],
    cta: "免费下载 Ruum",
  },
  proSection: {
    badge: "可选增值服务 · 一次性时长 PASS",
    title: "Ruum Cloud Pro Pass",
    subtitle:
      "免配 API Key、自动路由托管模型、无订阅续费套路。到期后不会静默扣款，所有本地开源功能永久照常使用。",
    recommendedTag: "主推最划算",
    oneTimeTag: "一次性买断时长",
    savePrefix: "省",
    perMonthSuffix: "/月",
    passLabels: {
      30: "30 天 Pass",
      90: "90 天 Pass",
      365: "365 天 Pass",
    },
    passNotes: {
      30: "适合集中清理一次开发机，或轻量体验托管模型。",
      90: "覆盖一个季度的 Agent 缓存、Worktree 与 Docker 增长。",
      365: "折合月均最低，全年省心使用。",
    },
    ctaLabel: "前往 Ruum 开通体验",
    ctaSubnote:
      "下载 Ruum → 设置 › AI › Ruum Cloud，立享 3 次免费体验，支持直接开通或兑换码（RUUM-XXXX-XXXX-XXXX）。",
    deliveryTitle: "开通与交付流程",
    deliverySteps: [
      "下载并安装 Ruum（macOS / Windows / Linux）。",
      "打开「设置 › AI › Ruum Cloud」，无需填 Key 即可先免费体验 3 次托管分析。",
      "按需选择 30 / 90 / 365 天 Pass（中国大陆支付宝，海外 Paddle 含税结账），或直接输入兑换码激活。",
    ],
  },
  comparison: {
    heading: "哪些永久免费，哪些由 Pass 提供",
    featureCol: "能力",
    freeCol: "开源免费版（¥0）",
    proCol: "Ruum Cloud Pro Pass",
    rows: [
      {
        feature: "GPUI 树状图与 Explore 内联搜索（Cmd/Ctrl+F）",
        freeValue: "已包含",
        proValue: "已包含",
      },
      { feature: "Docker 空间拆解 + 本地卷只读锁", freeValue: "已包含", proValue: "已包含" },
      { feature: "免 sudo 远程 SSH 与导出清理脚本", freeValue: "已包含", proValue: "已包含" },
      {
        feature: "原生包管理器清理（pnpm/uv/npm/pip/go/bun）",
        freeValue: "已包含",
        proValue: "已包含",
      },
      {
        feature: "O(1) Watchdog 与 8 工具 stdio MCP 服务",
        freeValue: "已包含",
        proValue: "已包含",
      },
      { feature: "BYOK（OpenAI / Anthropic / Gemini）", freeValue: "已包含", proValue: "已包含" },
      {
        feature: "本地 CLI / ACP（Claude、Codex、Cursor 等）",
        freeValue: "已包含",
        proValue: "已包含",
      },
      {
        feature: "Ruum Cloud AI 托管网关（Auto 智能路由）",
        freeValue: "每台设备 3 次免费体验",
        proValue: "30 / 90 / 365 天权益",
      },
      { feature: "密钥维护与模型可用性保障", freeValue: "用户自管", proValue: "由 Ruum 托管维护" },
      { feature: "自动续费", freeValue: "无", proValue: "无（一次性时长 Pass）" },
    ],
  },
  morBox: {
    eyebrow: "MERCHANT OF RECORD · 含税透明",
    title: "海外结账、发票与全球税费由 Paddle.com 统一处理。",
    body: "海外订单（USD / EUR / GBP / JPY / KRW）的结账流程由我们的在线转售商 Paddle.com 执行。Paddle.com 作为 Merchant of Record 处理付款、税费（VAT / Sales Tax / JCT）、发票与退款事宜。中国大陆订单通过支付宝以 CNY 含税一口价结算。",
    linksLabel: {
      terms: "服务条款",
      privacy: "隐私政策",
      refund: "退款政策（14 天）",
      paddleTerms: "Paddle Buyer Terms",
    },
  },
  fup: {
    eyebrow: "拒绝虚假「无限 AI」噱头",
    title: "透明的合理使用政策（FUP）",
    body: "云端推理需要真实算力成本。与其宣称无限额度再暗中降质，不如直接在设置页公开三个用量状态区，确保不会产生任何超额扣费。",
    zones: [
      {
        label: "NORMAL",
        title: "完整 Auto 模型路由",
        detail: "满足个人工作站与服务器日常磁盘清理分析的默认日/月预算。",
      },
      {
        label: "LIGHT MODE",
        title: "轻量模式平滑降级",
        detail: "短期用量偏高时自动切至轻量模型，仍可继续分析且无额外费用。",
      },
      {
        label: "LIMIT REACHED",
        title: "下周期自动重置",
        detail: "绝无超额账单。托管分析暂停至预算重置，BYOK 与本地 CLI 随时可用。",
      },
    ],
  },
  faq: {
    eyebrow: "直白问答",
    title: "付费前你可能最想问的问题",
    items: [
      {
        question: "为什么做一次性时长 Pass，而不是月度订阅？",
        answer:
          "因为清理硬盘本身就是脉冲型需求。有时连续跑完几个 Docker 和 Agent 项目会急着腾出上百 GB，有时好几个月相安无事。一次性 Pass 没有“忘了取消被扣款”的心理负担。",
      },
      {
        question: "我已经有 Claude Code、Codex 或 API Key，还有必要买吗？",
        answer:
          "大多数时候不需要。直接把你自己的 Key 或本地 CLI 接进 Ruum，完全免费。Pass 只适合想省掉配 Key 和维护成本的用户。",
      },
      {
        question: "Pass 到期后会发生什么？",
        answer:
          "不会自动扣款，也不会锁死软件。所有本地扫描、原生包管理器清理、Docker 空间分析、SSH 导出脚本、MCP 和 BYOK 功能照常永久可用。",
      },
      {
        question: "价格含税吗？买完不满意怎么退款？",
        answer:
          "全部币种均为含税一口价。海外 Paddle 订单享有购买后 14 天退款窗口，可通过订单收据自助入口或发邮件申请。",
      },
      {
        question: "开启 Ruum Cloud 会上传我的隐私文件吗？",
        answer:
          "不会。默认本地模式下零数据离开本机；主动触发云端分析时，仅发送当次分析所需的最小化脱敏目录摘要，绝不上传文件内容。",
      },
    ],
  },
};
