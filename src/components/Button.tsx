import Link from 'next/link';
import { cn } from '@/lib/utils';

type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'icon';
type ButtonSize = 'sm' | 'md' | 'lg';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  href?: string;
  className?: string;
  children?: React.ReactNode;
}

const variantStyles: Record<ButtonVariant, string> = {
  primary:
    'bg-terracotta-dark text-white hover:bg-terracotta-darker rounded-lg shadow-sm font-bold',
  secondary:
    'border-2 border-terracotta-dark text-terracotta-dark hover:bg-cream rounded-lg font-bold',
  ghost: 'text-terracotta-dark hover:text-terracotta-darker font-bold',
  icon: 'min-w-[48px] min-h-[48px] flex items-center justify-center text-brown-muted hover:text-terracotta-dark',
};

const sizeStyles: Record<ButtonSize, string> = {
  sm: 'h-9 text-sm px-4 min-h-[48px] sm:min-h-0',
  md: 'h-11 text-base px-6',
  lg: 'h-[52px] text-base px-8',
};

const focusStyles =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-terracotta-dark focus-visible:ring-offset-2';

const transitionStyles = 'transition-colors duration-200 ease-in-out';

export function Button({
  variant = 'primary',
  size = 'md',
  leftIcon,
  rightIcon,
  href,
  className,
  children,
  ...props
}: ButtonProps) {
  const classes = cn(
    'inline-flex items-center justify-center gap-2 cursor-pointer',
    variantStyles[variant],
    variant !== 'icon' && sizeStyles[size],
    focusStyles,
    transitionStyles,
    className
  );

  const content = (
    <>
      {leftIcon && <span className="shrink-0">{leftIcon}</span>}
      {children}
      {rightIcon && <span className="shrink-0">{rightIcon}</span>}
    </>
  );

  if (href) {
    const isExternal = href.startsWith('http');

    if (isExternal) {
      return (
        <a
          href={href}
          className={classes}
          target="_blank"
          rel="noopener noreferrer"
        >
          {content}
        </a>
      );
    }

    return (
      <Link href={href} className={classes}>
        {content}
      </Link>
    );
  }

  return (
    <button className={classes} {...props}>
      {content}
    </button>
  );
}
