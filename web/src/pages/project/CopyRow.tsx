import { useEffect, useRef, useState } from 'react';

interface Props {
  label: string;
  value: string;
  copy: string;
  copied: string;
}

export function CopyRow({ label, value, copy, copied }: Props) {
  const code = useRef<HTMLElement>(null);
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (!done) return;
    const timer = window.setTimeout(() => setDone(false), 1500);
    return () => window.clearTimeout(timer);
  }, [done]);

  // Clipboard access can be refused; then select the text so it can be copied by hand.
  const select = () => window.getSelection()?.selectAllChildren(code.current!);
  const onCopy = () => {
    if (!navigator.clipboard) return select();
    navigator.clipboard.writeText(value).then(() => setDone(true), select);
  };

  return (
    <>
      <p className="meta">{label}</p>
      <div className="copy-row">
        <code ref={code}>{value}</code>
        <button type="button" className="copy" aria-label={`${copy}: ${label}`} onClick={onCopy}>{done ? copied : copy}</button>
      </div>
    </>
  );
}
