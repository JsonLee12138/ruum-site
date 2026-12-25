import type { Locale } from "../types";
import { enLegal } from "./en";
import { jaLegal } from "./ja";
import { koLegal } from "./ko";
import type { LegalDictionary, LegalDocKey, LegalDocument } from "./types";
import { zhLegal } from "./zh";

export type { LegalDictionary, LegalDocKey, LegalDocument };
export {
  LEGAL_CONTACT_EMAIL,
  LEGAL_COUNTRY,
  LEGAL_EFFECTIVE_DATE,
  LEGAL_OPERATOR_NAME,
  LEGAL_OPERATOR_TYPE,
  PADDLE_BUYER_TERMS_URL,
  PADDLE_PRIVACY_URL,
} from "./constants";

const LEGAL_BY_LOCALE: Record<Locale, LegalDictionary> = {
  en: enLegal,
  zh: zhLegal,
  ja: jaLegal,
  ko: koLegal,
};

export function getLegalDoc(locale: Locale, key: LegalDocKey): LegalDocument {
  return (LEGAL_BY_LOCALE[locale] ?? enLegal)[key];
}
