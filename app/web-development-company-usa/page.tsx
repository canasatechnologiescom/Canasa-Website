import LandingRoute, { landingMeta } from '@/components/LandingRoute';

export const metadata = landingMeta('/web-development-company-usa');

export default function Page() {
  return <LandingRoute path="/web-development-company-usa" />;
}
