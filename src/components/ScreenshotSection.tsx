'use client';

import { useRef, useState, useCallback } from 'react';
import { cn } from '@/lib/utils';
import { SCREENSHOTS_HEADING, SCREENSHOT_ITEMS } from '@/lib/constants';
import { Section } from '@/components/Section';
import { PhoneMockup } from '@/components/PhoneMockup';
import { WireframePlaceholder } from '@/components/WireframePlaceholder';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export function ScreenshotSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const scrollRef = useRef<HTMLDivElement>(null);

  const handleScroll = useCallback(() => {
    const container = scrollRef.current;
    if (!container || !container.children.length) return;

    const scrollLeft = container.scrollLeft;
    const maxScroll = container.scrollWidth - container.clientWidth;
    const edgeThreshold = 10;

    // At the edges, the first/last item can't reach the container center,
    // so force the index to the boundary to keep arrows working correctly.
    if (scrollLeft <= edgeThreshold) {
      setActiveIndex(0);
      return;
    }
    if (scrollLeft >= maxScroll - edgeThreshold) {
      setActiveIndex(SCREENSHOT_ITEMS.length - 1);
      return;
    }

    const children = Array.from(container.children) as HTMLElement[];
    const containerRect = container.getBoundingClientRect();
    const containerCenter = containerRect.left + containerRect.width / 2;
    let closestIndex = 0;
    let closestDistance = Infinity;
    children.forEach((child, i) => {
      const childRect = child.getBoundingClientRect();
      const childCenter = childRect.left + childRect.width / 2;
      const distance = Math.abs(childCenter - containerCenter);
      if (distance < closestDistance) {
        closestDistance = distance;
        closestIndex = i;
      }
    });
    setActiveIndex(closestIndex);
  }, []);

  const scrollToIndex = useCallback((index: number) => {
    const container = scrollRef.current;
    if (!container || !container.children[index]) return;
    const child = container.children[index] as HTMLElement;
    container.scrollTo({
      left: child.offsetLeft - container.offsetLeft - (container.clientWidth - child.clientWidth) / 2,
      behavior: 'smooth',
    });
  }, []);

  return (
    <Section id="screenshots" background="secondary">
      {/* Header */}
      <div className="text-center mb-10">
        <h2 className="text-[28px] md:text-4xl font-bold text-brown leading-tight">
          {SCREENSHOTS_HEADING.title}
        </h2>
        <p className="mt-2 text-base text-brown-muted max-w-[640px] mx-auto">
          {SCREENSHOTS_HEADING.subtitle}
        </p>
      </div>

      {/* Carousel wrapper with arrows */}
      <div className="relative">
        {/* Left arrow -- hidden on mobile (per UI-SPEC) */}
        <button
          onClick={() => scrollToIndex(activeIndex - 1)}
          disabled={activeIndex === 0}
          aria-label="Previous screenshot"
          aria-disabled={activeIndex === 0}
          className={cn(
            'absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 z-10',
            'hidden md:flex items-center justify-center',
            'h-10 w-10 rounded-full bg-cream shadow-sm',
            'text-brown-muted hover:text-terracotta hover:shadow-md',
            'transition-all duration-200',
            'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-terracotta-dark focus-visible:ring-offset-2',
            activeIndex === 0 && 'opacity-30 cursor-not-allowed hover:text-brown-muted hover:shadow-sm'
          )}
        >
          <ChevronLeft className="h-6 w-6" />
        </button>

        {/* Scroll container */}
        <div
          ref={scrollRef}
          onScroll={handleScroll}
          role="region"
          aria-label="App screenshots"
          className="flex gap-6 overflow-x-auto snap-x snap-mandatory scrollbar-none px-4 md:px-12"
        >
          {SCREENSHOT_ITEMS.map((item) => (
            <div
              key={item.label}
              className="flex flex-col items-center gap-3 snap-center shrink-0 w-[calc(100vw-64px)] md:w-[280px] lg:w-[300px]"
            >
              <div className="w-full flex justify-center">
                <PhoneMockup size="gallery" label={`TermPulse ${item.label} screen`}>
                  <WireframePlaceholder label={item.label} />
                </PhoneMockup>
              </div>
              <span className="text-sm text-brown-muted">{item.label}</span>
            </div>
          ))}
        </div>

        {/* Right arrow */}
        <button
          onClick={() => scrollToIndex(activeIndex + 1)}
          disabled={activeIndex === SCREENSHOT_ITEMS.length - 1}
          aria-label="Next screenshot"
          aria-disabled={activeIndex === SCREENSHOT_ITEMS.length - 1}
          className={cn(
            'absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 z-10',
            'hidden md:flex items-center justify-center',
            'h-10 w-10 rounded-full bg-cream shadow-sm',
            'text-brown-muted hover:text-terracotta hover:shadow-md',
            'transition-all duration-200',
            'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-terracotta-dark focus-visible:ring-offset-2',
            activeIndex === SCREENSHOT_ITEMS.length - 1 && 'opacity-30 cursor-not-allowed hover:text-brown-muted hover:shadow-sm'
          )}
        >
          <ChevronRight className="h-6 w-6" />
        </button>
      </div>

      {/* Dot indicators */}
      <div className="flex items-center justify-center gap-2 mt-6" role="tablist" aria-label="Screenshot navigation">
        {SCREENSHOT_ITEMS.map((item, index) => (
          <button
            key={item.label}
            onClick={() => scrollToIndex(index)}
            aria-label={`Go to screenshot ${index + 1}: ${item.label}`}
            aria-current={activeIndex === index ? 'true' : undefined}
            className={cn(
              'rounded-full transition-all duration-200',
              'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-terracotta-dark',
              activeIndex === index
                ? 'h-3 w-3 bg-terracotta'
                : 'h-2 w-2 bg-brown-muted/30 hover:bg-brown-muted/50'
            )}
          />
        ))}
      </div>
    </Section>
  );
}
