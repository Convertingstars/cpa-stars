import LegalPage from '@/components/legal/LegalPage';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata('/refund-policy/');

export default function Page() {
  return <LegalPage slug="refund-policy" />;
}
