import { ReactNode } from 'react';

interface SlideSectionProps {
  id: string;
  bg?: 'ink' | 'forest';
  children: ReactNode;
}

/**
 * SlideSection — the shared wrapper for every pitch slide.
 *
 * Desktop: h-[100dvh] + snap-start, centered, overflow-hidden (true slide)
 * Mobile:  min-h-[100dvh] + auto height, py padding, no snap, no overflow-hidden
 *          so long content scrolls naturally instead of clipping.
 */
export default function SlideSection({ id, bg = 'ink', children }: SlideSectionProps) {
  const bgClass = bg === 'forest' ? 'bg-bathala-forest' : 'bg-bathala-ink';

  return (
    <section
      id={id}
      className={`
        ${bgClass}
        relative w-full
        flex items-center justify-center
        px-5 sm:px-10 lg:px-16

        /* Mobile: natural height, padding keeps content off nav bar */
        min-h-[100dvh] py-20

        /* Desktop: true slide — fixed height, snap, clip */
        md:h-[100dvh] md:py-0 md:snap-start md:overflow-hidden
      `}
    >
      {children}
    </section>
  );
}
