interface BrandMarkProps {
  compact?: boolean;
}

/**
 * Geometric 5-bar indicator inspired by the Start by Alura EM brandbook header (pages 3-13).
 */
export function StartBars({ dark = false }: { dark?: boolean }) {
  const activeColor = dark ? '#1e1d1d' : '#c8ff00';
  return (
    <span className="inline-flex items-center gap-[3px] shrink-0" aria-hidden="true">
      <span className="w-[10px] h-[10px]" style={{ backgroundColor: activeColor }} />
      <span className="w-[5px] h-[10px]" style={{ backgroundColor: activeColor }} />
      <span className="w-[4px] h-[10px]" style={{ backgroundColor: activeColor }} />
      <span className="w-[3px] h-[10px]" style={{ backgroundColor: activeColor }} />
      <span className="w-[2px] h-[10px]" style={{ backgroundColor: activeColor }} />
    </span>
  );
}

/**
 * Selection-handle bounding box motif from Page 13 of the EM Brandbook
 * (REFLEXÃO / COMPLEXIDADE / PROTAGONISMO).
 */
export function SelectionBoxTitle({
  children,
  accent = '#c8ff00',
}: {
  children: string;
  accent?: string;
}) {
  return (
    <span
      className="relative inline-block px-3 py-1 font-display font-bold tracking-tight text-[#f4f4f4]"
      style={{ border: `1.5px solid ${accent}` }}
    >
      {/* Corner handles matching brandbook page 13 */}
      <span
        className="absolute -top-[4px] -left-[4px] w-[7px] h-[7px]"
        style={{ backgroundColor: accent }}
        aria-hidden="true"
      />
      <span
        className="absolute -top-[4px] -right-[4px] w-[7px] h-[7px]"
        style={{ backgroundColor: accent }}
        aria-hidden="true"
      />
      <span
        className="absolute -bottom-[4px] -left-[4px] w-[7px] h-[7px]"
        style={{ backgroundColor: accent }}
        aria-hidden="true"
      />
      <span
        className="absolute -bottom-[4px] -right-[4px] w-[7px] h-[7px]"
        style={{ backgroundColor: accent }}
        aria-hidden="true"
      />
      {children}
    </span>
  );
}

export function BrandWordmark({ compact = false }: BrandMarkProps) {
  return (
    <span className="inline-flex items-center gap-3 whitespace-nowrap shrink-0">
      <StartBars />
      <span className="font-display font-semibold tracking-tight text-[#f4f4f4] text-base sm:text-lg">
        {compact ? 'Matriz CSD' : 'Matriz CSD'}
      </span>
    </span>
  );
}
