/** A message written inside a phone. Sending opens the visitor's own email app with the text filled in. */
import { useState } from 'react';
import { briefs, email } from './content';

export function Brief(): React.ReactElement {
  const [kind, setKind] = useState('');
  const [text, setText] = useState('');
  const subject = kind ? `Project: ${kind.toLowerCase()}` : 'Project enquiry';
  const href = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(text)}`;
  return (
    <div className="brief">
      <div className="brief-phone">
        <p className="brief-top">Isar Ahmad</p>
        <p className="bubble">Hi! What do you want to build?</p>
        <div className="picks" role="group" aria-label="Kind of project">
          {briefs.map((b) => (
            <button key={b} type="button" aria-pressed={kind === b} onClick={() => setKind(kind === b ? '' : b)}>{b}</button>
          ))}
        </div>
        {kind && <p className="bubble mine">{kind}</p>}
        <label htmlFor="brief-text">Your message</label>
        <textarea id="brief-text" value={text} onChange={(e) => setText(e.target.value)} placeholder="What it does, when you need it, and what you already have" />
        <a className="button" href={href}>Open in my email app</a>
      </div>
    </div>
  );
}
