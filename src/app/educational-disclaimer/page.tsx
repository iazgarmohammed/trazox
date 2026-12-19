import { LegalPage, legalMetadata } from "@/components/legal/legal-page";

export const metadata = legalMetadata("educational-disclaimer");

export default function Page() {
  return <LegalPage slug="educational-disclaimer" />;
}