"use client";

import { FEATURES, FEATURES_HEADING } from '@/lib/constants';
import { iconMap } from '@/lib/icons';
import { Section } from './Section';
import { Card } from './Card';
import { AnimateOnScroll, StaggerContainer, StaggerItem } from './AnimateOnScroll';

export function FeaturesSection() {
  return (
    <Section id="features" background="primary">
      <AnimateOnScroll>
        <h2 className="text-center text-[28px] font-bold tracking-[-0.02em] text-brown md:text-4xl">
          {FEATURES_HEADING.title}
        </h2>
        <p className="mx-auto mt-2 max-w-[640px] text-center text-base text-brown-muted">
          {FEATURES_HEADING.subtitle}
        </p>
      </AnimateOnScroll>

      <StaggerContainer className="mt-10 grid gap-6 lg:grid-cols-3">
        {FEATURES.map((feature) => {
          const Icon = iconMap[feature.icon];
          return (
            <StaggerItem key={feature.title}>
              <Card>
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-terracotta-light">
                  {Icon && <Icon className="h-6 w-6 text-terracotta" />}
                </div>
                <h3 className="mt-4 font-bold text-brown">{feature.title}</h3>
                <p className="mt-2 text-sm text-brown-muted leading-relaxed">
                  {feature.description}
                </p>
              </Card>
            </StaggerItem>
          );
        })}
      </StaggerContainer>
    </Section>
  );
}
