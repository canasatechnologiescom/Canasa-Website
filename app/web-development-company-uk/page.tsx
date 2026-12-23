import LandingRoute, { landingMeta } from '@/components/LandingRoute';

export const metadata = landingMeta('/web-development-company-uk');

export default function Page() {
  return <LandingRoute path="/web-development-company-uk" />;
}
