import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { LANGS } from '../lib/language';
import { content } from '../pages/metro/content';
import { MetroPage } from '../pages/metro/MetroPage';
import { metro } from './metro';

const cards = () => Array.from(document.querySelectorAll('.line-card strong'), n => n.textContent);
const detail = () => document.querySelector('#detail-panel h3')?.textContent;

describe('metro page', () => {
  it.each(LANGS)('is written in %s', lang => {
    localStorage.setItem('site-lang', lang);
    render(<MetroPage data={metro} />);
    const t = content[lang];
    expect(screen.getByRole('heading', { level: 1 }).textContent).toBe(t.title);
    expect(screen.getByText(t.labels.maxClear)).toBeTruthy();
    expect(screen.getByText(t.how.title)).toBeTruthy();
    expect(document.title).toBe(t.meta.title);
  });

  it('filters the lines and keeps the selection among those shown', () => {
    render(<MetroPage data={metro} />);
    expect(cards()).toEqual(['Line 1', 'Line 4']);
    expect(detail()).toBe('Line 1');
    fireEvent.click(screen.getByRole('button', { name: /Disrupted now/ }));
    expect(cards()).toEqual(['Line 4']);
    expect(detail()).toBe('Line 4');
    fireEvent.click(screen.getByRole('button', { name: /Disrupted now/ })); // a second click shows all again
    expect(cards()).toEqual(['Line 1', 'Line 4']);
    expect(detail()).toBe('Line 4');
  });

  it('shows the messages and counts of the chosen line', () => {
    Element.prototype.scrollIntoView = () => {};
    render(<MetroPage data={metro} />);
    fireEvent.click(screen.getByText('Line 4', { selector: '.line-card strong' }));
    expect(screen.getByText('Signal failure')).toBeTruthy();
    expect(screen.queryByText('Old news')).toBeNull();
    expect(screen.getByText('31/12/2026 08:00 → 31/12/2026 10:00')).toBeTruthy();
    expect(screen.getByRole('cell', { name: '2026-12' })).toBeTruthy();
  });

  it('says so when there is no data', () => {
    render(<MetroPage />);
    expect(screen.getByText(content.en.labels.empty)).toBeTruthy();
    expect(document.querySelector('#dashboard')).toBeNull();
  });
});
