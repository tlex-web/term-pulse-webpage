import { cn } from '@/lib/utils';
import { Container } from './Container';

interface SectionProps {
  id?: string;
  background?: 'primary' | 'secondary';
  className?: string;
  children: React.ReactNode;
}

export function Section({ id, background = 'primary', className, children }: SectionProps) {
  return (
    <section
      id={id}
      className={cn(
        'py-12 md:py-16',
        background === 'primary' ? 'bg-cream' : 'bg-cream-dark',
        className
      )}
    >
      <Container>{children}</Container>
    </section>
  );
}
