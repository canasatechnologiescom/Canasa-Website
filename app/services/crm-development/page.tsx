import LandingRoute, { landingMeta } from '@/components/LandingRoute';

export const metadata = landingMeta('/services/crm-development');

export default function Page() {
  return <LandingRoute path="/services/crm-development" />;
}
