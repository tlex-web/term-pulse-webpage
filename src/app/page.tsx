import { Section } from '@/components/Section';
import { Button } from '@/components/Button';
import { Card } from '@/components/Card';
import { Badge } from '@/components/Badge';
import {
  HERO_CONTENT,
  FEATURES,
  FEATURES_HEADING,
  HOW_IT_WORKS,
  HOW_IT_WORKS_HEADING,
  SOCIAL_PROOF,
  FAQ_ITEMS,
} from '@/lib/constants';

export default function Home() {
  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <Section background="primary" className="py-16 md:py-24">
        <div className="max-w-3xl">
          <Badge>{FEATURES_HEADING.subtitle}</Badge>
          <h1 className="mt-6 text-4xl font-bold tracking-tight text-brown md:text-5xl lg:text-[56px] lg:leading-tight">
            {HERO_CONTENT.headline}
          </h1>
          <p className="mt-4 text-lg text-brown-muted">
            {HERO_CONTENT.subheadline}
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Button variant="primary" size="lg" href="#signup">
              {HERO_CONTENT.primaryCta}
            </Button>
            <Button
              variant="secondary"
              size="lg"
              href={HERO_CONTENT.secondaryCtaUrl}
            >
              {HERO_CONTENT.secondaryCta}
            </Button>
          </div>
        </div>
      </Section>

      {/* Social Proof */}
      <Section background="secondary">
        <div className="flex flex-wrap justify-center gap-8 md:gap-16">
          {SOCIAL_PROOF.map((item) => (
            <div key={item.label} className="text-center">
              <p className="text-2xl font-bold text-terracotta">{item.value}</p>
              <p className="text-sm text-brown-muted">{item.label}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* Features Section */}
      <Section id="features" background="primary">
        <div className="text-center">
          <h2 className="text-3xl font-bold text-brown">
            {FEATURES_HEADING.title}
          </h2>
          <p className="mx-auto mt-2 max-w-2xl text-brown-muted">
            {FEATURES_HEADING.subtitle}
          </p>
        </div>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((feature) => (
            <Card key={feature.title}>
              <Badge>{feature.icon}</Badge>
              <h3 className="mt-4 text-lg font-bold text-brown">
                {feature.title}
              </h3>
              <p className="mt-2 text-sm text-brown-muted">
                {feature.description}
              </p>
            </Card>
          ))}
        </div>
      </Section>

      {/* How It Works Section */}
      <Section id="how-it-works" background="secondary">
        <h2 className="text-center text-3xl font-bold text-brown">
          {HOW_IT_WORKS_HEADING.title}
        </h2>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {HOW_IT_WORKS.map((step) => (
            <Card key={step.number} padding="compact">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-terracotta-dark text-white font-bold">
                {step.number}
              </div>
              <h3 className="mt-3 font-bold text-brown">{step.title}</h3>
              <p className="mt-1 text-sm text-brown-muted">
                {step.description}
              </p>
            </Card>
          ))}
        </div>
      </Section>

      {/* Button Showcase -- temporary, proves all variants and sizes */}
      <Section background="primary">
        <h2 className="text-2xl font-bold text-brown">
          {FEATURES_HEADING.title}
        </h2>
        <p className="mt-2 text-brown-muted">
          {FEATURES_HEADING.subtitle}
        </p>

        <div className="mt-8 space-y-6">
          <div className="flex flex-wrap items-center gap-4">
            <Button variant="primary" size="sm">
              {HERO_CONTENT.primaryCta}
            </Button>
            <Button variant="primary" size="md">
              {HERO_CONTENT.primaryCta}
            </Button>
            <Button variant="primary" size="lg">
              {HERO_CONTENT.primaryCta}
            </Button>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <Button variant="secondary" size="sm">
              {HERO_CONTENT.secondaryCta}
            </Button>
            <Button variant="secondary" size="md">
              {HERO_CONTENT.secondaryCta}
            </Button>
            <Button variant="secondary" size="lg">
              {HERO_CONTENT.secondaryCta}
            </Button>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <Button variant="ghost" size="sm">
              {HERO_CONTENT.secondaryCta}
            </Button>
            <Button variant="ghost" size="md">
              {HERO_CONTENT.secondaryCta}
            </Button>
            <Button variant="ghost" size="lg">
              {HERO_CONTENT.secondaryCta}
            </Button>
          </div>
        </div>
      </Section>

      {/* FAQ Showcase */}
      <Section id="faq" background="secondary">
        <h2 className="text-center text-3xl font-bold text-brown">
          {FAQ_ITEMS[0].question}
        </h2>
        <div className="mt-8 space-y-4">
          {FAQ_ITEMS.map((item) => (
            <Card key={item.question} padding="compact">
              <h3 className="font-bold text-brown">{item.question}</h3>
              <p className="mt-1 text-sm text-brown-muted">{item.answer}</p>
            </Card>
          ))}
        </div>
      </Section>
    </main>
  );
}
