import LandingRoute, { landingMeta } from '@/components/LandingRoute';

export const metadata = landingMeta('/services/ecommerce-development');

export default function Page() {
  return <LandingRoute path="/services/ecommerce-development" />;
}
