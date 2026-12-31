export const formatMinutes = (m: number) =>
  m >= 60 ? `${Math.floor(m / 60)}h ${String(Math.round(m % 60)).padStart(2, '0')}m` : `${Math.round(m)}m`;

export const formatNumber = (n: number, decimals = 0) =>
  n.toLocaleString('en-US', { minimumFractionDigits: decimals, maximumFractionDigits: decimals });

/** A race time, as 22:05 or 1:45:30. */
export const clock = (sec: number) => {
  const h = Math.floor(sec / 3600), m = Math.floor((sec % 3600) / 60), s = String(Math.round(sec % 60)).padStart(2, '0');
  return h ? `${h}:${String(m).padStart(2, '0')}:${s}` : `${m}:${s}`;
};

/** A time difference without its sign, as 1:05. */
export const gap = (sec: number) => {
  const a = Math.abs(sec);
  return `${Math.floor(a / 60)}:${String(a % 60).padStart(2, '0')}`;
};

export const sportName = (sport: string) => sport.replace(/([a-z])([A-Z])/g, '$1 $2');
