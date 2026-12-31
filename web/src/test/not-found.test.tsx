import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { content } from '../pages/not-found/content';
import { advance, hero, newGame, pause, press, type Game } from '../pages/not-found/game';
import { NotFoundPage } from '../pages/not-found/NotFoundPage';

/** Runs the game in small steps, without new obstacles unless the test places them. */
const run = (game: Game, seconds: number) => {
  for (let t = 0; t < seconds; t += 0.01) {
    game.gap = 1000;
    advance(game, 0.01, 600, 1000);
  }
};
const started = (best = 0) => {
  const game = newGame(best);
  press(game, 0);
  return game;
};

describe('404 page', () => {
  it('offers the way home and the game, with root-relative links', () => {
    localStorage.setItem('site-lang', 'fr');
    render(<NotFoundPage />);
    expect(screen.getByRole('heading', { level: 1 }).textContent).toBe(content.fr.heading);
    expect(screen.getByRole('link', { name: content.fr.home }).getAttribute('href')).toBe('/');
    expect(screen.getByRole('application').dataset.state).toBe('ready');
  });
});

describe('Lost Page game', () => {
  it('jumps and lands', () => {
    const game = started();
    press(game, 0);
    run(game, 0.3);
    expect(game.lift).toBeGreaterThan(60);
    run(game, 1);
    expect(game.lift).toBe(0);
  });

  it('is lower while ducking', () => {
    const game = started();
    const standing = hero(game).h;
    game.duck = true;
    expect(hero(game).h).toBeLessThan(standing);
  });

  it('ends on a collision and keeps the best score', () => {
    const game = started(3);
    run(game, 1);
    game.obstacles.push({ kind: 'books', x: 40 });
    run(game, 0.02);
    expect(game.state).toBe('over');
    expect(game.best).toBe(game.score);
    expect(game.best).toBeGreaterThan(3);
  });

  it('lets a ducking hero pass under the paper plane, not a standing one', () => {
    for (const [duck, state] of [[true, 'running'], [false, 'over']] as const) {
      const game = started();
      game.duck = duck;
      game.obstacles.push({ kind: 'plane', x: 70 });
      run(game, 0.3);
      expect(game.state).toBe(state);
    }
  });

  it('does not restart right after a collision, and resumes after a pause', () => {
    const game = started();
    game.obstacles.push({ kind: 'books', x: 40 });
    run(game, 0.02); // over at 1000 ms
    expect(press(game, 1100)).toBe(false);
    expect(game.state).toBe('over');
    expect(press(game, 2000)).toBe(true);
    run(game, 0.5);
    const score = game.score;
    pause(game);
    expect(press(game, 3000)).toBe(false);
    expect([game.state, game.score]).toEqual(['running', score]);
  });
});
