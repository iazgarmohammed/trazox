import type { LegalDocument } from "../legal-types";
import { cookiePolicy } from "./cookie-policy";
import { educationalDisclaimer } from "./educational-disclaimer";
import { privacyPolicy } from "./privacy-policy";
import { riskDisclosure } from "./risk-disclosure";
import { terms } from "./terms";

export const legalDocumentList: LegalDocument[] = [
  privacyPolicy,
  terms,
  educationalDisclaimer,
  riskDisclosure,
  cookiePolicy,
];