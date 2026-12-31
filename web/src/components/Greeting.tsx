import { useEffect, useRef, useState } from 'react';
import { reducedMotion } from '../lib/motion';

// The greeting keeps turning through the four languages I speak; the hand waves on each "Hola".
const HELLOS = ['Hello', 'Salut', 'Ciao', 'Hola'];

export function Greeting({ text }: { text: string }) {
  const comma = text.indexOf(',');
  const first = text.slice(0, comma);
  const [word, setWord] = useState(first);
  const [out, setOut] = useState(false);
  const hand = useRef<HTMLSpanElement>(null);

  const wave = () => {
    const node = hand.current;
    if (!node) return;
    node.classList.remove('is-waving');
    void node.offsetWidth; // restart the animation
    node.classList.add('is-waving');
  };

  useEffect(() => {
    setWord(first);
    setOut(false);
    if (reducedMotion()) return;
    let timer = 0;
    let step = 0;
    const next = () => {
      setOut(true);
      timer = window.setTimeout(() => {
        const hello = HELLOS[step++ % HELLOS.length];
        setWord(hello);
        setOut(false);
        if (hello === 'Hola') wave();
        timer = window.setTimeout(next, 2500);
      }, 350);
    };
    timer = window.setTimeout(next, 2500);
    return () => window.clearTimeout(timer);
  }, [text, first]);

  return (
    <h1 id="greeting">
      {/* Screen readers get the plain sentence, not the changing word. */}
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        <span className="hello-line">
          <span className="hello-slot">
            {/* Unseen copies of every greeting keep the slot as wide as the longest, so the rest stays still. */}
            {HELLOS.map(hello => <span key={hello} className="hello-ghost">{hello + ','}</span>)}
            <span className={out ? 'hello-word is-out' : 'hello-word'}>{word + ','}</span>
          </span>
          {text.slice(comma + 1)}
          <svg key={text} className="route" viewBox="0 0 300 20" preserveAspectRatio="none" focusable="false">
            <path pathLength="1" d="M3 13 C 40 2, 70 20, 112 11 S 190 3, 225 12 S 275 14, 297 8" />
          </svg>
        </span>{' '}
        <span className="wave" ref={hand} onMouseEnter={wave}>👋</span>
      </span>
    </h1>
  );
}
