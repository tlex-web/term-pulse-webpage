"use client";

import { HOW_IT_WORKS, HOW_IT_WORKS_HEADING } from '@/lib/constants';
import { ChevronRight } from 'lucide-react';
import { Section } from './Section';
import { Card } from './Card';
import { AnimateOnScroll, StaggerContainer, StaggerItem } from './AnimateOnScroll';

export function HowItWorksSection() {
  return (
    <Section id="how-it-works" background="secondary">
      <AnimateOnScroll>
        <h2 className="text-center text-[28px] font-bold tracking-[-0.02em] text-brown md:text-4xl">
          {HOW_IT_WORKS_HEADING.title}
        </h2>
      </AnimateOnScroll>

      {/* Desktop layout */}
      <StaggerContainer className="mt-10 hidden lg:flex lg:items-start">
        {HOW_IT_WORKS.map((step, index) => (
          <div key={step.number} className="contents">
            <StaggerItem className="flex-1">
              <Card padding="compact">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-terracotta-dark text-white font-bold">
                  {step.number}
                </div>
                <h3 className="mt-3 font-bold text-brown">{step.title}</h3>
                <p className="mt-1 text-sm text-brown-muted">{step.description}</p>
              </Card>
            </StaggerItem>
            {index < HOW_IT_WORKS.length - 1 && (
              <StaggerItem>
                <div
                  className="flex w-12 shrink-0 items-center self-center px-1"
                  aria-hidden="true"
                >
                  <div className="h-0 w-full border-t-2 border-dashed border-terracotta/30" />
                  <ChevronRight className="h-4 w-4 shrink-0 text-terracotta/40" />
                </div>
              </StaggerItem>
            )}
          </div>
        ))}
      </StaggerContainer>

      {/* Mobile layout */}
      <StaggerContainer className="mt-10 flex flex-col items-center gap-0 lg:hidden">
        {HOW_IT_WORKS.map((step, index) => (
          <StaggerItem key={step.number} className="w-full max-w-sm">
            <Card padding="compact">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-terracotta-dark text-white font-bold">
                {step.number}
              </div>
              <h3 className="mt-3 font-bold text-brown">{step.title}</h3>
              <p className="mt-1 text-sm text-brown-muted">{step.description}</p>
            </Card>
            {index < HOW_IT_WORKS.length - 1 && (
              <div className="flex h-6 justify-center" aria-hidden="true">
                <div className="w-0 border-l-2 border-dashed border-terracotta/30" />
              </div>
            )}
          </StaggerItem>
        ))}
      </StaggerContainer>
    </Section>
  );
}
