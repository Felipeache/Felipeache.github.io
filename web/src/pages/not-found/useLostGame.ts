import { useEffect, useRef } from 'react';
import { track } from '../../lib/analytics';
import type { Theme } from '../../lib/theme';
import type { LostText } from './content';
import { draw, readColours } from './draw';
import { advance, HEIGHT, newGame, pause, press, type Game } from './game';

const BEST_KEY = 'site-404-best';

function storedBest() {
  try { return Number(localStorage.getItem(BEST_KEY)) || 0; } catch { return 0; }
}

/** Connects the game to a canvas, the keyboard, touch and the screen refresh. */
export function useLostGame(text: LostText, theme: Theme) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const words = useRef(text);
  const redraw = useRef(() => {});

  // A new language or theme repaints the picture without restarting the game.
  useEffect(() => {
    words.current = text;
    redraw.current();
  }, [text, theme]);

  useEffect(() => {
    const canvas = canvasRef.current!;
    const ctx = canvas.getContext('2d');
    const game: Game = newGame(storedBest());
    let width = 600, frame = 0, last: number | null = null;

    const paint = () => {
      canvas.dataset.state = game.state;
      canvas.dataset.score = String(game.score);
      if (ctx) draw(ctx, game, width, readColours(), words.current);
    };
    redraw.current = paint;

    const resize = () => {
      const ratio = window.devicePixelRatio || 1;
      width = canvas.clientWidth || 600;
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(HEIGHT * ratio);
      ctx?.setTransform(ratio, 0, 0, ratio, 0, 0);
      paint();
    };

    const step = (now: number) => {
      if (game.state !== 'running') return;
      const dt = last === null ? 0 : Math.min((now - last) / 1000, 0.05);
      last = now;
      advance(game, dt, width, performance.now());
      paint();
      if ((game.state as Game['state']) === 'over') {
        try { localStorage.setItem(BEST_KEY, String(game.best)); } catch { /* storage unavailable */ }
        return;
      }
      frame = requestAnimationFrame(step);
    };

    const act = () => {
      const wasRunning = game.state === 'running';
      if (press(game, performance.now())) track('click/404-game');
      if (wasRunning || game.state !== 'running') return;
      last = null;
      paint();
      frame = requestAnimationFrame(step);
    };

    // Keys control the game when it has focus, or when nothing else does and the page is at the top.
    const keysAreOurs = () => {
      const a = document.activeElement;
      return a === canvas || ((!a || a === document.body) && window.scrollY < 40);
    };
    const keyDown = (e: KeyboardEvent) => {
      if (!keysAreOurs() || e.ctrlKey || e.metaKey || e.altKey) return;
      if (e.code === 'Space' || e.code === 'ArrowUp') { e.preventDefault(); if (!e.repeat) act(); }
      else if (e.code === 'ArrowDown' && game.state === 'running') { e.preventDefault(); game.duck = true; }
    };
    const keyUp = (e: KeyboardEvent) => { if (e.code === 'ArrowDown') game.duck = false; };
    const pointerDown = (e: PointerEvent) => {
      e.preventDefault();
      canvas.focus({ preventScroll: true });
      const low = e.pointerType !== 'mouse' && e.clientY - canvas.getBoundingClientRect().top > HEIGHT / 2;
      if (game.state === 'running' && low) game.duck = true;
      else act();
    };
    const release = () => { game.duck = false; };
    const stop = () => { if (game.state === 'running') { pause(game); paint(); } };
    const hidden = () => { if (document.hidden) stop(); };

    const listeners = new AbortController();
    const { signal } = listeners;
    window.addEventListener('keydown', keyDown, { signal });
    window.addEventListener('keyup', keyUp, { signal });
    window.addEventListener('blur', stop, { signal });
    window.addEventListener('resize', resize, { signal });
    document.addEventListener('visibilitychange', hidden, { signal });
    canvas.addEventListener('pointerdown', pointerDown, { signal });
    for (const name of ['pointerup', 'pointercancel', 'pointerleave']) canvas.addEventListener(name, release, { signal });
    resize();

    return () => {
      listeners.abort();
      cancelAnimationFrame(frame);
    };
  }, []);

  return canvasRef;
}
