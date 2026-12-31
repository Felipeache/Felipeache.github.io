import { CopyRow } from './CopyRow';
import type { DownloadText } from './types';

export const APK = '/assets/PdfToolkit-1.3.apk';

/** The APK button, plus the checksums to verify the file with. */
export function Download({ text }: { text: DownloadText }) {
  const rows = [[text.expected, text.md5], [text.expectedSha, text.sha256], ...text.commands];
  return (
    <div id="download">
      <a className="btn" href={APK} download>{text.button}</a>
      <p className="meta">{text.size}</p>
      <details className="card md5-box verify">
        <summary>{text.verifyHeading}</summary>
        <p>{text.verify}</p>
        {rows.map(([label, value], i) => <CopyRow key={i} label={label} value={value} copy={text.copy} copied={text.copied} />)}
      </details>
    </div>
  );
}
