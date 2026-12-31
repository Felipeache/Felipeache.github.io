import { useRef, useState } from 'react';
import { Reveal } from '../../layout/Reveal';
import { track } from '../../lib/analytics';
import { reducedMotion } from '../../lib/motion';
import { matches, type Filter } from './filters';
import { LineDetail } from './LineDetail';
import { LineGrid } from './LineGrid';
import { Summary } from './Summary';
import type { MetroData, MetroText } from './types';

export function Dashboard({ data, text }: { data: MetroData; text: MetroText }) {
  const [filter, setFilter] = useState<Filter>('all');
  const [picked, setPicked] = useState<string>();
  const heading = useRef<HTMLHeadingElement>(null);
  const visible = data.lines.filter(line => matches(line, filter));
  // Until a line is chosen, or when the filter hides it, the first one shown is the selected one.
  const selected = visible.find(line => line.code === picked) ?? visible[0];

  const changeFilter = (next: Filter) => {
    const value = next === filter ? 'all' : next;
    track('click/metro-filter-' + value);
    const shown = data.lines.filter(line => matches(line, value));
    setPicked((shown.find(line => line.code === selected?.code) ?? shown[0])?.code);
    setFilter(value);
  };

  const select = (code: string) => {
    track('click/metro-line-' + code);
    setPicked(code);
    heading.current?.scrollIntoView({ behavior: reducedMotion() ? 'auto' : 'smooth', block: 'start' });
  };

  return (
    <div id="dashboard">
      <Reveal><Summary data={data} labels={text.labels} filter={filter} onFilter={changeFilter} /></Reveal>
      <h2 id="h-lines">{text.labels.lines}</h2>
      <Reveal><LineGrid lines={visible} selected={selected?.code} labels={text.labels} onSelect={select} /></Reveal>
      <h2 id="h-detail" ref={heading}>{text.labels.detail}</h2>
      <Reveal>
        <LineDetail line={selected} labels={text.labels} />
        <details className="how" id="how">
          <summary>{text.how.title}</summary>
          <ol className="how-steps">{text.how.steps.map(step => <li key={step}>{step}</li>)}</ol>
        </details>
      </Reveal>
    </div>
  );
}
