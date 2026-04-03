import { cn } from '@/lib/utils';

interface CardProps {
  padding?: 'compact' | 'default';
  className?: string;
  children: React.ReactNode;
}

export function Card({ padding = 'default', className, children }: CardProps) {
  return (
    <div
      className={cn(
        'bg-white rounded-md shadow-md transition-shadow duration-300 hover:shadow-lg',
        padding === 'compact' ? 'p-4' : 'p-6',
        className
      )}
    >
      {children}
    </div>
  );
}
