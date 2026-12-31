import { ChevronDown, ChevronUp, type LucideIcon } from 'lucide-react';
import { useState, type ReactNode } from 'react';

interface Props {
  id: string;
  icon?: LucideIcon;
  title: string;
  subtitle?: ReactNode;
  children: ReactNode;
}

/** A card that can be folded away; the browser remembers which ones are closed. */
export function Card({ id, icon: Icon, title, subtitle, children }: Props) {
  const key = 'athlete-closed-' + id;
  const [open, setOpen] = useState(() => {
    try { return localStorage.getItem(key) !== '1'; } catch { return true; }
  });
  const toggle = () => {
    setOpen(!open);
    try { localStorage.setItem(key, open ? '1' : '0'); } catch { /* storage unavailable */ }
  };
  const action = open ? 'Collapse' : 'Expand';
  const Chevron = open ? ChevronUp : ChevronDown;

  return (
    <section className="bg-card border border-line rounded-2xl p-5 text-center">
      <div className="relative px-10">
        <h2 className="text-lg font-bold">
          <button type="button" onClick={toggle} aria-expanded={open} aria-controls={'card-' + id}
            className="w-full flex items-center justify-center gap-2 cursor-pointer hover:text-strava">
            {Icon && <Icon size={18} className="text-strava shrink-0" />}{title}
          </button>
        </h2>
        {subtitle && <p className="text-xs text-zinc-500">{subtitle}</p>}
        <button type="button" onClick={toggle} aria-expanded={open} aria-controls={'card-' + id} aria-label={`${action} ${title}`} title={action}
          className="absolute right-0 top-0 w-9 h-9 grid place-items-center rounded-lg border border-line text-zinc-400 hover:border-strava hover:text-zinc-100">
          <Chevron size={16} />
        </button>
      </div>
      <div id={'card-' + id} hidden={!open} className="mt-4">{children}</div>
    </section>
  );
}
