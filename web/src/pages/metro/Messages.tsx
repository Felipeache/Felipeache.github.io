import { formatPrimStamp } from './format';
import type { Message, MetroText } from './types';

function period({ begin, end }: Message, until: string) {
  if (begin && end) return `${formatPrimStamp(begin)} → ${formatPrimStamp(end)}`;
  return end ? `${until} ${formatPrimStamp(end)}` : formatPrimStamp(begin);
}

export function Messages({ messages, labels }: { messages: Message[]; labels: MetroText['labels'] }) {
  if (!messages.length) return <p className="muted">{labels.noMessages}</p>;
  return (
    <ul className="msg-list">
      {messages.map((m, i) => {
        const severity = m.severity || 'information';
        return (
          <li key={i}>
            <div className="msg-meta">
              <span className={'sev status-pill ' + severity}>{labels[severity] || severity}</span>
              {m.status === 'future' && <span className="msg-tag">{labels.planned}</span>}
              {m.tags?.map(tag => <span key={tag} className="msg-tag">{tag}</span>)}
            </div>
            <p className="msg-title">{m.title || ''}</p>
            {m.body && <p className="msg-body">{m.body}</p>}
            {(m.begin || m.end) && <p className="msg-when">{period(m, labels.until)}</p>}
          </li>
        );
      })}
    </ul>
  );
}
