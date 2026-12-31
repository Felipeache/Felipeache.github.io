// Lost Page: a sheet of paper runs home, jumping over desk clutter. Rules only; no React, no canvas.
export const HEIGHT = 200;
export const GROUND = 168;
const HERO_X = 36, GRAVITY = 1800, JUMP = 580;

export const KINDS = {
  mug: { w: 24, h: 26, y: 0 },
  stapler: { w: 38, h: 18, y: 0 },
  books: { w: 30, h: 36, y: 0 },
  plane: { w: 34, h: 14, y: 28 }, // flies at head height: duck under it
};
export type Kind = keyof typeof KINDS;
export type State = 'ready' | 'running' | 'paused' | 'over';
export interface Obstacle { kind: Kind; x: number }

export interface Game {
  state: State;
  score: number;
  best: number;
  speed: number;
  lift: number;
  vy: number;
  duck: boolean;
  obstacles: Obstacle[];
  gap: number;
  travelled: number;
  overAt: number;
}

const START = { score: 0, speed: 260, lift: 0, vy: 0, duck: false, gap: 260, travelled: 0 };

export const newGame = (best = 0): Game => ({ ...START, obstacles: [], state: 'ready', best, overAt: 0 });

/** Space, tap or ↑: jumps while running, otherwise starts or resumes. True when a new run begins. */
export function press(game: Game, now: number): boolean {
  if (game.state === 'running') {
    if (game.lift === 0) { game.vy = JUMP; game.duck = false; }
    return false;
  }
  if (game.state === 'over' && now - game.overAt < 400) return false; // avoid restarting by accident
  const fresh = game.state !== 'paused';
  if (fresh) Object.assign(game, START, { obstacles: [] });
  game.state = 'running';
  return fresh;
}

export function pause(game: Game) {
  if (game.state !== 'running') return;
  game.duck = false;
  game.state = 'paused';
}

export function hero(game: Game) {
  const low = game.duck && game.lift === 0;
  const w = low ? 38 : 28;
  const h = low ? 22 : 38;
  return { x: HERO_X, y: GROUND - game.lift - h, w, h };
}

function collides(game: Game) {
  const me = hero(game);
  return game.obstacles.some(o => {
    const k = KINDS[o.kind], top = GROUND - k.y - k.h;
    // A few pixels of forgiveness on each side.
    return me.x + 4 < o.x + k.w - 3 && me.x + me.w - 4 > o.x + 3 && me.y + 3 < top + k.h - 2 && me.y + me.h - 2 > top + 3;
  });
}

/** Moves the game on by `dt` seconds, so it runs at the same speed on every screen. */
export function advance(game: Game, dt: number, width: number, now: number, random = Math.random) {
  if (game.state !== 'running') return;
  game.speed = Math.min(620, game.speed + 6 * dt);
  game.travelled += game.speed * dt;
  game.score = Math.floor(game.travelled / 25);

  game.vy -= GRAVITY * (game.duck ? 2.2 : 1) * dt; // ducking in mid-air drops faster
  game.lift = Math.max(0, game.lift + game.vy * dt);
  if (game.lift === 0 && game.vy < 0) game.vy = 0;

  game.gap -= game.speed * dt;
  if (game.gap <= 0) {
    const kinds: Kind[] = game.score > 60 ? ['mug', 'stapler', 'books', 'plane'] : ['mug', 'stapler', 'books'];
    game.obstacles.push({ kind: kinds[Math.floor(random() * kinds.length)], x: width + 10 });
    game.gap = game.speed * 0.8 + random() * 260; // always leaves room to land
  }
  game.obstacles.forEach(o => { o.x -= game.speed * dt; });
  game.obstacles = game.obstacles.filter(o => o.x + KINDS[o.kind].w > -10);

  if (collides(game)) {
    game.overAt = now;
    game.best = Math.max(game.best, game.score);
    game.state = 'over';
  }
}
