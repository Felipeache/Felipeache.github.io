import { TriangleAlert } from 'lucide-react';
import { useToday } from './useToday';

export function StaleBanner({ generated }: { generated: string }) {
  const today = useToday();
  if (generated >= today) return null;
  return (
    <div role="status" className="max-w-[1400px] mx-auto px-4 sm:px-6 pt-4">
      <div className="rounded-lg border border-amber-500/30 bg-amber-500/10 px-3 py-2 text-xs text-amber-300 flex items-center gap-2">
        <TriangleAlert size={14} /> Data as of {generated}.
      </div>
    </div>
  );
}
