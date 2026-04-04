"use client";

import { Section } from '@/components/Section';
import { Badge } from '@/components/Badge';
import { Button } from '@/components/Button';
import { PhoneMockup } from '@/components/PhoneMockup';
import { WireframePlaceholder } from '@/components/WireframePlaceholder';
import { HERO_CONTENT, FEATURES_HEADING } from '@/lib/constants';
import { AnimateOnScroll } from './AnimateOnScroll';

export function HeroSection() {
  return (
    <Section background="primary" className="py-16 md:py-24">
      <div className="flex flex-col lg:flex-row lg:items-center lg:gap-12">
        {/* Text column */}
        <AnimateOnScroll className="lg:w-[55%]">
          <Badge>{FEATURES_HEADING.subtitle}</Badge>

          <h1 className="mt-6 text-[40px] leading-[1.1] font-bold tracking-[-0.02em] text-brown md:text-5xl lg:text-[56px] lg:leading-tight">
            {HERO_CONTENT.headline}
          </h1>

          <p className="mt-4 text-base text-brown-muted leading-relaxed">
            {HERO_CONTENT.subheadline}
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <Button variant="primary" size="lg" href="#signup">
              {HERO_CONTENT.primaryCta}
            </Button>
            <Button variant="secondary" size="lg" href={HERO_CONTENT.secondaryCtaUrl}>
              {HERO_CONTENT.secondaryCta}
            </Button>
          </div>
        </AnimateOnScroll>

        {/* Mockup column */}
        <AnimateOnScroll delay={0.2} className="mt-12 lg:mt-0 lg:w-[45%] flex justify-center">
          <PhoneMockup priority>
            <WireframePlaceholder />
          </PhoneMockup>
        </AnimateOnScroll>
      </div>
    </Section>
  );
}
