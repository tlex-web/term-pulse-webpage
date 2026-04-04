import { Navbar } from '@/components/Navbar';
import { HeroSection } from '@/components/HeroSection';
import { SocialProofBar } from '@/components/SocialProofBar';
import { FeaturesSection } from '@/components/FeaturesSection';
import { HowItWorksSection } from '@/components/HowItWorksSection';
import { ScreenshotSection } from '@/components/ScreenshotSection';
import { FAQSection } from '@/components/FAQSection';
import { SignupSection } from '@/components/SignupSection';
import { FooterSection } from '@/components/FooterSection';

export default function Home() {
  return (
    <>
      <Navbar />
      <main id="main" className="min-h-screen">
        <HeroSection />
        <SocialProofBar />
        <FeaturesSection />
        <HowItWorksSection />
        <ScreenshotSection />
        <FAQSection />
        <SignupSection />
        <FooterSection />
      </main>
    </>
  );
}
