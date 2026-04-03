import { cn } from '@/lib/utils';

interface BadgeProps {
  className?: string;
  children: React.ReactNode;
}

export function Badge({ className, children }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-block rounded-full bg-terracotta-light px-3 py-1 text-sm font-bold text-terracotta-text',
        className
      )}
    >
      {children}
    </span>
  );
}
