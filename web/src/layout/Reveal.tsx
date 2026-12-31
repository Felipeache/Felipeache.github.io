import type { ReactNode } from 'react';
import { useInView } from '../hooks/useInView';

/** A block that fades in when it is scrolled to. */
export function Reveal({ className, children }: { className?: string; children: ReactNode }) {
  const [ref, inView] = useInView<HTMLDivElement>();
  return (
    <div ref={ref} className={[className, inView && 'in'].filter(Boolean).join(' ') || undefined} data-reveal="">
      {children}
    </div>
  );
}
