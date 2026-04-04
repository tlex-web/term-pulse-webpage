import { Navbar } from '@/components/Navbar';
import { HeroSection } from '@/components/HeroSection';
import { SocialProofBar } from '@/components/SocialProofBar';
import { FeaturesSection } from '@/components/FeaturesSection';
import { HowItWorksSection } from '@/components/HowItWorksSection';
import { ScreenshotSection } from '@/components/ScreenshotSection';
import { FAQSection } from '@/components/FAQSection';
import { SignupSection } from '@/components/SignupSection';
import { FooterSection } from '@/components/FooterSection';

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "TermPulse",
  applicationCategory: "EducationalApplication",
  operatingSystem: "Android, iOS, Web",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
  description:
    "A weekly planner that teaches university students to estimate time accurately. Track how long tasks actually take, see where your estimates were off, and improve week by week.",
  url: "https://term-pulse.web.app",
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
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
