import { LegalPage, legalMetadata } from "@/components/legal/legal-page";
import { privacyPolicy } from "@/lib/content/legal/privacy-policy";

export const metadata = legalMetadata(privacyPolicy);

export default function Page() {
  return <LegalPage doc={privacyPolicy} />;
}
