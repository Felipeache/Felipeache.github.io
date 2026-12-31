import { GROUND, HEIGHT, hero, KINDS, type Game, type Obstacle } from './game';
import type { LostText } from './content';

export type Colours = Record<'text' | 'muted' | 'accent' | 'accent-2' | 'surface' | 'border', string>;
type Point = [number, number];

export function readColours(): Colours {
  const css = getComputedStyle(document.documentElement);
  const names = ['text', 'muted', 'accent', 'accent-2', 'surface', 'border'] as const;
  return Object.fromEntries(names.map(n => [n, css.getPropertyValue('--' + n).trim()])) as Colours;
}

export function draw(ctx: CanvasRenderingContext2D, game: Game, width: number, C: Colours, text: LostText) {
  const line = (points: Point[], colour: string, size = 2) => {
    ctx.strokeStyle = colour; ctx.lineWidth = size; ctx.beginPath();
    points.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
    ctx.stroke();
  };
  const shape = (points: Point[], fill: string, stroke?: string) => {
    ctx.beginPath();
    points.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
    ctx.closePath();
    ctx.fillStyle = fill; ctx.fill();
    if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = 2; ctx.stroke(); }
  };

  const drawHero = () => {
    const { x, y, w, h } = hero(game);
    const legs = 6, bottom = y + h - legs, fold = 9;
    const stride = game.state === 'running' && game.lift === 0 ? (Math.floor(game.travelled / 18) % 2 ? 4 : -4) : 0;
    line([[x + 9, bottom], [x + 9 + stride, y + h]], C.text, 3);
    line([[x + w - 9, bottom], [x + w - 9 - stride, y + h]], C.text, 3);
    shape([[x, y], [x + w - fold, y], [x + w, y + fold], [x + w, bottom], [x, bottom]], '#ffffff', C.accent);
    shape([[x + w - fold, y], [x + w - fold, y + fold], [x + w, y + fold]], C.border, C.accent);
    ctx.fillStyle = '#1d2433';
    const eye = y + Math.min(12, h * 0.4);
    if (game.state === 'over') {
      [w - 15, w - 7].forEach(dx => {
        line([[x + dx - 2, eye - 2], [x + dx + 2, eye + 2]], '#1d2433', 1.5);
        line([[x + dx + 2, eye - 2], [x + dx - 2, eye + 2]], '#1d2433', 1.5);
      });
    } else {
      ctx.fillRect(x + w - 16, eye - 2, 3, 4);
      ctx.fillRect(x + w - 8, eye - 2, 3, 4);
    }
    if (h > 30) [22, 27].forEach(dy => line([[x + 5, y + dy], [x + w - 6, y + dy]], '#9aa4b5', 1.5));
  };

  const drawObstacle = ({ kind, x }: Obstacle) => {
    const k = KINDS[kind], y = GROUND - k.y - k.h;
    if (kind === 'mug') {
      ctx.fillStyle = C['accent-2']; ctx.fillRect(x, y + 6, 18, k.h - 6);
      ctx.strokeStyle = C['accent-2']; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(x + 18, y + 16, 5, -Math.PI / 2, Math.PI / 2); ctx.stroke();
      line([[x + 5, y + 3], [x + 7, y]], C.muted); line([[x + 11, y + 3], [x + 13, y]], C.muted);
    } else if (kind === 'stapler') {
      shape([[x, y + 12], [x + k.w, y + 12], [x + k.w, y + k.h], [x, y + k.h]], C.muted);
      shape([[x + 2, y + 2], [x + k.w - 6, y], [x + k.w, y + 9], [x + 4, y + 10]], C.accent);
    } else if (kind === 'books') {
      ([[0, 30, C.accent], [3, 26, C['accent-2']], [1, 28, C.muted]] as const).forEach(([dx, w, colour], i) => {
        ctx.fillStyle = colour; ctx.fillRect(x + dx, y + i * 12, w, 11);
      });
    } else {
      shape([[x, y + 7], [x + k.w, y], [x + k.w - 10, y + k.h]], C.text);
      line([[x, y + 7], [x + k.w - 4, y + 4]], C.surface, 1.5);
    }
  };

  ctx.clearRect(0, 0, width, HEIGHT);
  line([[0, GROUND + 1], [width, GROUND + 1]], C.muted);
  ctx.fillStyle = C.border;
  for (let x = -(game.travelled % 46); x < width; x += 46) ctx.fillRect(x, GROUND + 8, 14, 2);
  game.obstacles.forEach(drawObstacle);
  drawHero();
  ctx.font = '600 13px system-ui, sans-serif';
  ctx.fillStyle = C.muted;
  ctx.textAlign = 'right';
  ctx.fillText(`${text.score} ${game.score}   ${text.best} ${game.best}`, width - 12, 22);
  if (game.state !== 'running') {
    ctx.textAlign = 'center';
    ctx.fillStyle = C.text;
    ctx.font = `600 ${width < 420 ? 13 : 16}px system-ui, sans-serif`;
    ctx.fillText(game.state === 'over' ? text.over : game.state === 'paused' ? text.paused : text.start, width / 2, 68);
  }
}
