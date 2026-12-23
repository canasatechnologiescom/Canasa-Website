import LandingRoute, { landingMeta } from '@/components/LandingRoute';

export const metadata = landingMeta('/services/custom-software-development');

export default function Page() {
  return <LandingRoute path="/services/custom-software-development" />;
}
