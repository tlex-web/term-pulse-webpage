interface WireframePlaceholderProps {
  label?: string;
}

export function WireframePlaceholder({ label }: WireframePlaceholderProps) {
  return (
    <div aria-hidden="true" className={`flex h-full flex-col gap-3 p-4${label ? ' relative' : ''}`}>
      {/* Status bar */}
      <div className="flex items-center justify-between">
        <div className="h-2 w-10 rounded-full bg-brown/10" />
        <div className="h-2 w-6 rounded-full bg-brown/10" />
      </div>

      {/* Header bar */}
      <div className="h-8 w-3/4 rounded-lg bg-terracotta/20" />

      {/* Task rows */}
      <div className="mt-2 flex flex-col gap-2">
        {Array.from({ length: 5 }).map((_, i) => (
          <div key={i} className="flex items-center gap-2">
            <div className="h-4 w-4 shrink-0 rounded-sm bg-terracotta/15" />
            <div className="h-3 flex-1 rounded-full bg-brown/8" />
          </div>
        ))}
      </div>

      {/* Spacer */}
      <div className="flex-1" />

      {/* Bottom nav */}
      <div className="flex items-center justify-around">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="h-3 w-8 rounded-full bg-brown/10" />
        ))}
      </div>

      {/* Label overlay */}
      {label && (
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-sm font-medium text-brown/40">{label}</span>
        </div>
      )}
    </div>
  );
}
