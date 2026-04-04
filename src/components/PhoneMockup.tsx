import { cn } from '@/lib/utils';

interface PhoneMockupProps {
  children: React.ReactNode;
  size?: 'default' | 'gallery';
  label?: string;
  priority?: boolean;
  className?: string;
}

const sizeClasses: Record<'default' | 'gallery', string> = {
  default: 'w-[220px] md:w-[280px] lg:w-auto lg:max-h-[min(520px,70vh)] lg:aspect-[9/19.5]',
  gallery: 'w-[200px] md:w-[240px] lg:w-[260px] aspect-[9/19.5]',
};

export function PhoneMockup({ children, size = 'default', label = 'TermPulse app preview', priority = false, className }: PhoneMockupProps) {
  return (
    <div
      role="img"
      aria-label={label}
      data-priority={priority}
      className={cn(
        'relative rounded-[40px] border-[8px] border-brown/80 bg-white p-2 shadow-xl',
        sizeClasses[size],
        className
      )}
    >
      {/* Notch */}
      <div className="absolute left-1/2 top-0 h-6 w-24 -translate-x-1/2 rounded-b-2xl bg-brown/80" />

      {/* Screen area */}
      <div className="overflow-hidden rounded-[28px] bg-cream-dark aspect-[9/19.5]">
        {children}
      </div>
    </div>
  );
}
