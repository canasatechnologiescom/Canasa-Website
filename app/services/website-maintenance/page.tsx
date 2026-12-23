import LandingRoute, { landingMeta } from '@/components/LandingRoute';

export const metadata = landingMeta('/services/website-maintenance');

export default function Page() {
  return <LandingRoute path="/services/website-maintenance" />;
}
