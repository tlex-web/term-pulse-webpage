import { Container } from '@/components/Container';
import { Button } from '@/components/Button';
import { FOOTER, HERO_CONTENT } from '@/lib/constants';

export function FooterSection() {
  return (
    <footer className="border-t border-border bg-cream-dark py-8">
      <Container>
        <div className="flex flex-col items-center gap-6 text-center md:flex-row md:items-start md:justify-between md:text-left">
          <div>
            <p className="text-sm text-brown-muted">{FOOTER.tagline}</p>
          </div>

          <div className="flex flex-col items-center gap-3 md:items-end">
            <div className="flex flex-wrap items-center gap-4">
              <a
                href={FOOTER.appUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-terracotta-dark hover:underline"
              >
                {FOOTER.appUrlLabel}
              </a>
              <span className="text-brown-muted/30">|</span>
              <a
                href={`mailto:${FOOTER.contactEmail}`}
                className="text-sm text-terracotta-dark hover:underline"
              >
                {FOOTER.contactEmail}
              </a>
              <span className="text-brown-muted/30">|</span>
              <span className="text-xs text-brown-muted max-w-[280px]">
                {FOOTER.privacyNote}
              </span>
            </div>
            <Button variant="secondary" size="sm" href="#signup">
              {HERO_CONTENT.primaryCta}
            </Button>
          </div>
        </div>

        <div className="mt-4 border-t border-border pt-4 text-center">
          <p className="text-xs text-brown-muted">{FOOTER.copyright}</p>
        </div>
      </Container>
    </footer>
  );
}
