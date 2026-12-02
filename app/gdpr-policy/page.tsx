import { LegalPage, legalMetadata } from "@/components/legal/legal-page";
import { gdprPolicy } from "@/lib/content/legal/gdpr-policy";

export const metadata = legalMetadata(gdprPolicy);

export default function Page() {
  return <LegalPage doc={gdprPolicy} />;
}
