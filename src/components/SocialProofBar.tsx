"use client";

import { SOCIAL_PROOF } from '@/lib/constants';
import { Section } from './Section';
import { AnimateOnScroll } from './AnimateOnScroll';

export function SocialProofBar() {
  return (
    <Section background="secondary" className="py-8">
      <AnimateOnScroll>
        <div className="flex flex-wrap justify-center divide-x divide-border">
          {SOCIAL_PROOF.map((item) => (
            <div key={item.label} className="px-6 md:px-10 text-center">
              {item.value === '1' ? (
                <p className="text-sm text-brown-muted">{item.label}</p>
              ) : (
                <>
                  <p className="text-2xl font-bold text-terracotta md:text-4xl">
                    {item.value}
                  </p>
                  <p className="mt-1 text-sm text-brown-muted">{item.label}</p>
                </>
              )}
            </div>
          ))}
        </div>
      </AnimateOnScroll>
    </Section>
  );
}
