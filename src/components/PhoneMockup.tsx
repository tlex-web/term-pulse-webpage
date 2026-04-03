interface PhoneMockupProps {
  children: React.ReactNode;
}

export function PhoneMockup({ children }: PhoneMockupProps) {
  return (
    <div
      role="img"
      aria-label="TermPulse app preview"
      className="relative w-[220px] md:w-[280px] lg:w-auto lg:max-h-[min(520px,70vh)] lg:aspect-[9/19.5] rounded-[40px] border-[8px] border-brown/80 bg-white p-2 shadow-xl"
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
