import { HeroSection } from '@/components/HeroSection';
import { SocialProofBar } from '@/components/SocialProofBar';
import { FeaturesSection } from '@/components/FeaturesSection';
import { HowItWorksSection } from '@/components/HowItWorksSection';
import { FooterSection } from '@/components/FooterSection';

export default function Home() {
  return (
    <main className="min-h-screen">
      <HeroSection />
      <SocialProofBar />
      <FeaturesSection />
      <HowItWorksSection />
      <FooterSection />
    </main>
  );
}
