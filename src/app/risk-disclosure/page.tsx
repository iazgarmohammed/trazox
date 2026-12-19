import { LegalPage, legalMetadata } from "@/components/legal/legal-page";

export const metadata = legalMetadata("risk-disclosure");

export default function Page() {
  return <LegalPage slug="risk-disclosure" />;
}