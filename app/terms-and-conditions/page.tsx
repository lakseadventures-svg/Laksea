import { LegalPage, legalMetadata } from "@/components/legal/legal-page";
import { termsAndConditions } from "@/lib/content/legal/terms-and-conditions";

export const metadata = legalMetadata(termsAndConditions);

export default function Page() {
  return <LegalPage doc={termsAndConditions} />;
}
