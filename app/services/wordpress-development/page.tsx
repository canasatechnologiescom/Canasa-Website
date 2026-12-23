import LandingRoute, { landingMeta } from '@/components/LandingRoute';

export const metadata = landingMeta('/services/wordpress-development');

export default function Page() {
  return <LandingRoute path="/services/wordpress-development" />;
}
