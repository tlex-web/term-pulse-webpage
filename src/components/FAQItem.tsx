import type { FAQItem as FAQItemType } from '@/lib/types';
import { cn } from '@/lib/utils';
import { Plus } from 'lucide-react';

interface FAQItemProps {
  item: FAQItemType;
  isOpen: boolean;
  onToggle: () => void;
}

export function FAQItem({ item, isOpen, onToggle }: FAQItemProps) {
  return (
    <div className="border-t border-border">
      <button
        onClick={onToggle}
        aria-expanded={isOpen}
        className={cn(
          'flex w-full items-center justify-between py-4 text-left',
          'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-terracotta-dark focus-visible:ring-offset-2'
        )}
      >
        <span className="text-base font-bold text-brown pr-4">{item.question}</span>
        <span
          className={cn(
            'shrink-0 transition-transform duration-200',
            isOpen && 'rotate-45'
          )}
        >
          <Plus className="h-5 w-5 text-terracotta" />
        </span>
      </button>
      <div
        className={cn(
          'grid transition-[grid-template-rows] duration-300 ease-out',
          isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
        )}
      >
        <div className="overflow-hidden">
          <p className="pb-4 text-base text-brown-muted leading-relaxed">
            {item.answer}
          </p>
        </div>
      </div>
    </div>
  );
}
