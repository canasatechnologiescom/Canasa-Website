import LandingRoute, { landingMeta } from '@/components/LandingRoute';

export const metadata = landingMeta('/services/nextjs-development');

export default function Page() {
  return <LandingRoute path="/services/nextjs-development" />;
}
