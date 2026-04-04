"use client";

import { useState, useEffect } from 'react';
import { cn } from '@/lib/utils';
import { NAV_ITEMS } from '@/lib/constants';
import { Button } from '@/components/Button';
import { Container } from '@/components/Container';
import { Menu, X } from 'lucide-react';
import { MobileMenu } from '@/components/MobileMenu';

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('');
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // Scroll detection
  useEffect(() => {
    function handleScroll() {
      setIsScrolled(window.scrollY > 50);
    }

    // Check initial scroll position (page restore)
    handleScroll();

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Active section detection via IntersectionObserver
  useEffect(() => {
    const sections = document.querySelectorAll('section[id]');
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      {
        rootMargin: '-80px 0px -60% 0px',
        threshold: 0,
      }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  function handleNavClick(e: React.MouseEvent<HTMLAnchorElement>, href: string) {
    e.preventDefault();
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
    if (isMenuOpen) {
      setIsMenuOpen(false);
    }
  }

  return (
    <header
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300 ease-in-out',
        isScrolled
          ? 'bg-cream/95 backdrop-blur-sm shadow-sm border-b border-border'
          : 'bg-transparent'
      )}
    >
      <Container className="flex h-16 items-center justify-between">
        {/* Left: Wordmark */}
        <a href="#" className="text-base font-bold text-brown">
          TermPulse
        </a>

        {/* Center/Right: Desktop nav links (hidden below lg) */}
        <nav aria-label="Main navigation" className="hidden lg:flex items-center gap-8">
          {NAV_ITEMS.slice(0, 4).map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={(e) => handleNavClick(e, item.href)}
              className={cn(
                'text-base transition-colors duration-200',
                activeSection === item.href.slice(1)
                  ? 'text-terracotta-dark font-bold border-b-2 border-terracotta-dark pb-1'
                  : 'text-brown-muted hover:text-brown'
              )}
            >
              {item.label}
            </a>
          ))}
          {/* CTA button */}
          <Button variant="primary" size="sm" href={NAV_ITEMS[4].href}>
            {NAV_ITEMS[4].label}
          </Button>
        </nav>

        {/* Mobile: Hamburger button (visible below lg) */}
        <Button
          variant="icon"
          className="lg:hidden"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={isMenuOpen}
          aria-controls="mobile-menu"
        >
          <span className="relative h-6 w-6">
            <Menu
              className={cn(
                'absolute inset-0 h-6 w-6 transition-all duration-200',
                isMenuOpen ? 'opacity-0 rotate-90' : 'opacity-100 rotate-0'
              )}
            />
            <X
              className={cn(
                'absolute inset-0 h-6 w-6 transition-all duration-200',
                isMenuOpen ? 'opacity-100 rotate-0' : 'opacity-0 -rotate-90'
              )}
            />
          </span>
        </Button>
      </Container>

      {/* Mobile Menu */}
      <MobileMenu
        isOpen={isMenuOpen}
        onClose={() => setIsMenuOpen(false)}
        onNavClick={handleNavClick}
        activeSection={activeSection}
      />
    </header>
  );
}
