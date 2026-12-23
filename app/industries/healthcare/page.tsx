import LandingRoute, { landingMeta } from '@/components/LandingRoute';

export const metadata = landingMeta('/industries/healthcare');

export default function Page() {
  return <LandingRoute path="/industries/healthcare" />;
}
