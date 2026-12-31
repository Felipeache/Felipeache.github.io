import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { strings } from '../layout/strings';
import { LANGS, LANG_NAMES } from '../lib/language';
import { content } from '../pages/home/content';
import { HomePage } from '../pages/home/HomePage';
import { projects, type Slug } from '../pages/project/content';
import { ProjectPage } from '../pages/project/ProjectPage';
import { TrainingPage } from '../pages/training/TrainingPage';
import { athlete } from './athlete';

const slugs = Object.keys(projects) as Slug[];
const nav = () => Array.from(document.querySelectorAll('#nav a'), a => [a.textContent, a.getAttribute('href'), a.getAttribute('aria-current')]);
const choose = (name: string) => fireEvent.click(screen.getByRole('button', { name }));

describe('shared header', () => {
  it('uses plain section links on the home page', () => {
    render(<HomePage />);
    expect(nav()).toEqual([['Work', '#work', null], ['Training', '/training.html', null], ['Contact', '#contact', null], ['CV', '/assets/CV_Luis_Felipe_Henao_EN.pdf', null]]);
  });

  it.each(slugs)('leads back home from %s and highlights Work', slug => {
    render(<ProjectPage slug={slug} />);
    expect(nav().slice(0, 3)).toEqual([['Work', '/#work', 'true'], ['Training', '/training.html', null], ['Contact', '/#contact', null]]);
    expect(screen.getByRole('link', { name: projects[slug].en.back }).getAttribute('href')).toBe('/#work');
  });

  it('highlights Training and offers no flags there', () => {
    render(<TrainingPage data={athlete} />);
    expect(nav()[1]).toEqual(['Training', '/training.html', 'page']);
    expect(screen.queryByRole('group', { name: 'Language' })).toBeNull();
  });
});

describe('language and theme', () => {
  it('switches the whole page and remembers the choice', () => {
    render(<HomePage />);
    choose(LANG_NAMES.fr);
    expect(screen.getByRole('heading', { name: content.fr.work.title })).toBeTruthy();
    expect(nav()[0][0]).toBe(strings.fr.nav.work);
    expect(document.documentElement.lang).toBe('fr');
    expect(localStorage.getItem('site-lang')).toBe('fr');
  });

  it('starts in the stored language', () => {
    localStorage.setItem('site-lang', 'es');
    render(<ProjectPage slug="validation" />);
    expect(screen.getByRole('heading', { level: 1 }).textContent).toBe(projects.validation.es.title);
  });

  it('keeps the stored language on the English-only training page', () => {
    localStorage.setItem('site-lang', 'fr');
    render(<TrainingPage data={athlete} />);
    expect(nav()[0][0]).toBe('Work');
    expect(localStorage.getItem('site-lang')).toBe('fr');
  });

  it('switches the theme and remembers it', () => {
    render(<HomePage />);
    choose(strings.en.toLight);
    expect(document.documentElement.getAttribute('data-theme')).toBe('light');
    expect(localStorage.getItem('site-theme')).toBe('light');
  });
});

describe('project pages', () => {
  it.each(slugs.flatMap(slug => LANGS.map(lang => [slug, lang] as const)))('%s shows every section in %s', (slug, lang) => {
    localStorage.setItem('site-lang', lang);
    render(<ProjectPage slug={slug} />);
    for (const section of projects[slug][lang].sections) expect(screen.getByRole('heading', { name: section.heading })).toBeTruthy();
    expect(document.title).toBe(projects[slug][lang].meta.title);
  });

  it('offers the app download with its checksums', () => {
    const { download } = projects['pdf-toolkit'].en;
    render(<ProjectPage slug="pdf-toolkit" />);
    expect(screen.getByRole('link', { name: download!.button }).getAttribute('href')).toBe('/assets/PdfToolkit-1.3.apk');
    expect(screen.getByText(download!.md5)).toBeTruthy();
    expect(screen.getByText(download!.sha256)).toBeTruthy();
  });
});

describe('copy buttons', () => {
  it('copy the checksum and say so', async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, 'clipboard', { value: { writeText }, configurable: true });
    const { download } = projects['pdf-toolkit'].en;
    render(<ProjectPage slug="pdf-toolkit" />);
    fireEvent.click(screen.getByRole('button', { name: `Copy: ${download!.expected}`, hidden: true }));
    expect(writeText).toHaveBeenCalledWith(download!.md5);
    expect(await screen.findByText('Copied')).toBeTruthy();
  });
});

describe('training page', () => {
  it('shows the cards without recovery data', () => {
    render(<TrainingPage data={athlete} best={[{ name: '5K', seconds: 1325, date: '2026-05-01' }]} />);
    for (const title of [/All-time personal bests/, /Race Plan/, /Training Calendar/, /Weekly Summary/, /Latest runs/, /Training Load/]) {
      expect(screen.getAllByRole('button', { name: title }).length).toBeGreaterThan(0);
    }
    expect(screen.getByText('22:05')).toBeTruthy();
    expect(screen.queryByText('Recovery')).toBeNull();
  });

  it('shows recovery when the local file provides it', () => {
    render(<TrainingPage data={athlete} recovery={[{ date: athlete.generated, sleep: 7.25 }]} />);
    expect(screen.getByRole('button', { name: 'Recovery' })).toBeTruthy();
  });

  it('browses to a past week', () => {
    render(<TrainingPage data={athlete} />);
    expect(screen.getByText('Easy run')).toBeTruthy();
    choose('Previous week');
    expect(screen.getByText('Strength Training')).toBeTruthy();
  });

  it('remembers a folded card', () => {
    const { unmount } = render(<TrainingPage data={athlete} />);
    choose('Collapse Latest runs');
    unmount();
    render(<TrainingPage data={athlete} />);
    expect(screen.getByRole('button', { name: 'Expand Latest runs' })).toBeTruthy();
  });

  it('says so when the data file is missing', () => {
    render(<TrainingPage />);
    expect(screen.getByText(/could not be loaded/)).toBeTruthy();
  });
});
