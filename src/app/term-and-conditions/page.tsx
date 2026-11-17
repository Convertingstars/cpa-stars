import LegalPage from '@/components/legal/LegalPage';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata('/term-and-conditions/');

export default function Page() {
  return <LegalPage slug="term-and-conditions" />;
}
