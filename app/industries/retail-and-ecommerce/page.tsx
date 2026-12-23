import LandingRoute, { landingMeta } from '@/components/LandingRoute';

export const metadata = landingMeta('/industries/retail-and-ecommerce');

export default function Page() {
  return <LandingRoute path="/industries/retail-and-ecommerce" />;
}
