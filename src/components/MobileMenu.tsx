"use client";

import { useEffect, useRef } from 'react';
import { cn } from '@/lib/utils';
import { NAV_ITEMS } from '@/lib/constants';
import { Button } from '@/components/Button';

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
  onNavClick: (e: React.MouseEvent<HTMLAnchorElement>, href: string) => void;
  activeSection: string;
}

export function MobileMenu({ isOpen, onClose, onNavClick, activeSection }: MobileMenuProps) {
  const scrollYRef = useRef(0);

  // Body scroll lock
  useEffect(() => {
    if (isOpen) {
      scrollYRef.current = window.scrollY;
      document.body.style.overflow = 'hidden';
      document.body.style.position = 'fixed';
      document.body.style.top = `-${scrollYRef.current}px`;
      document.body.style.width = '100%';
    }

    return () => {
      if (isOpen) {
        document.body.style.overflow = '';
        document.body.style.position = '';
        document.body.style.top = '';
        document.body.style.width = '';
        window.scrollTo(0, scrollYRef.current);
      }
    };
  }, [isOpen]);

  // Escape key handler
  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    }

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  function handleLinkClick(e: React.MouseEvent<HTMLAnchorElement>, href: string) {
    onNavClick(e, href);
    onClose();
  }

  return (
    <div
      id="mobile-menu"
      className={cn(
        'fixed inset-0 top-16 z-40 bg-cream-dark lg:hidden',
        'transition-all duration-300 ease-out',
        isOpen
          ? 'opacity-100 translate-y-0'
          : 'opacity-0 -translate-y-4 pointer-events-none'
      )}
    >
      <nav className="flex h-full flex-col items-center justify-center gap-8">
        {NAV_ITEMS.slice(0, 4).map((item) => (
          <a
            key={item.href}
            href={item.href}
            onClick={(e) => handleLinkClick(e, item.href)}
            className={cn(
              'text-base font-bold transition-colors duration-200',
              activeSection === item.href.slice(1) ? 'text-terracotta-dark' : 'text-brown'
            )}
          >
            {item.label}
          </a>
        ))}
        <div className="mt-4">
          <Button variant="primary" size="lg" href={NAV_ITEMS[4].href} onClick={onClose}>
            {NAV_ITEMS[4].label}
          </Button>
        </div>
      </nav>
    </div>
  );
}
