import type { PassDurationDays } from "../pricing-data";

export interface PricingComparisonRow {
  feature: string;
  freeValue: string;
  proValue: string;
}

export interface PricingFaqItem {
  question: string;
  answer: string;
}

export interface PricingCopy {
  meta: {
    title: string;
    description: string;
  };
  hero: {
    eyebrow: string;
    titleLine1: string;
    titleLine2: string;
    subtitle: string;
    badges: string[];
  };
  currencySelector: {
    label: string;
    paddleHint: string;
    alipayHint: string;
    autoRegionHint: string;
    taxInclusiveBadge: string;
  };
  freeCard: {
    badge: string;
    title: string;
    price: string;
    cadence: string;
    description: string;
    highlights: string[];
    cta: string;
  };
  proSection: {
    badge: string;
    title: string;
    subtitle: string;
    recommendedTag: string;
    oneTimeTag: string;
    savePrefix: string;
    perMonthSuffix: string;
    passLabels: Record<PassDurationDays, string>;
    passNotes: Record<PassDurationDays, string>;
    ctaLabel: string;
    ctaSubnote: string;
    deliveryTitle: string;
    deliverySteps: string[];
  };
  comparison: {
    heading: string;
    featureCol: string;
    freeCol: string;
    proCol: string;
    rows: PricingComparisonRow[];
  };
  morBox: {
    eyebrow: string;
    title: string;
    body: string;
    linksLabel: {
      terms: string;
      privacy: string;
      refund: string;
      paddleTerms: string;
    };
  };
  fup: {
    eyebrow: string;
    title: string;
    body: string;
    zones: {
      label: string;
      title: string;
      detail: string;
    }[];
  };
  faq: {
    eyebrow: string;
    title: string;
    items: PricingFaqItem[];
  };
}
