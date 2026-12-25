export type LegalDocKey = "terms" | "privacy" | "refund";

export interface LegalFact {
  label: string;
  value: string;
  href?: string;
}

export interface LegalLink {
  label: string;
  href: string;
  external?: boolean;
}

export interface LegalSection {
  id: string;
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  links?: LegalLink[];
}

export interface LegalDocument {
  metaTitle: string;
  metaDescription: string;
  eyebrow: string;
  title: string;
  summary: string;
  effectiveLabel: string;
  effectiveDate: string;
  tocTitle: string;
  facts: LegalFact[];
  callout?: {
    title: string;
    body: string;
    links?: LegalLink[];
  };
  sections: LegalSection[];
  relatedLinksHeading: string;
}

export type LegalDictionary = Record<LegalDocKey, LegalDocument>;
