import LandingRoute, { landingMeta } from '@/components/LandingRoute';

export const metadata = landingMeta('/industries/food-and-hospitality');

export default function Page() {
  return <LandingRoute path="/industries/food-and-hospitality" />;
}
