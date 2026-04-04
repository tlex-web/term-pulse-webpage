'use client';

import { useState } from 'react';
import { FAQ_ITEMS, FAQ_HEADING } from '@/lib/constants';
import { Section } from '@/components/Section';
import { FAQItem } from '@/components/FAQItem';

export function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const handleToggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <Section id="faq" background="primary">
      <div className="text-center mb-8">
        <h2 className="text-[28px] md:text-4xl font-bold text-brown leading-tight">
          {FAQ_HEADING.title}
        </h2>
      </div>

      <div className="max-w-3xl mx-auto">
        {FAQ_ITEMS.map((item, index) => (
          <FAQItem
            key={item.question}
            item={item}
            isOpen={openIndex === index}
            onToggle={() => handleToggle(index)}
          />
        ))}
      </div>
    </Section>
  );
}
