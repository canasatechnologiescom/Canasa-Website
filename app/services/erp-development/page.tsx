import LandingRoute, { landingMeta } from '@/components/LandingRoute';

export const metadata = landingMeta('/services/erp-development');

export default function Page() {
  return <LandingRoute path="/services/erp-development" />;
}
