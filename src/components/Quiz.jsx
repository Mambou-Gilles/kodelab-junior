import { useMemo, useState } from 'react';
import { marked } from 'marked';
import Editor from './Editor.jsx';
import Markdown from './Markdown.jsx';
import { markExercise, useProgress } from '../lib/progress.js';

const KIND = { choice: 'Choose the answer', output: 'Predict the output', fill: 'Fill in the missing code' };

// The same question always shows its options in the same (mixed) order.
function shuffle(list, seed) {
  let h = 0;
  for (const c of seed) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  const a = list.slice();
  for (let i = a.length - 1; i > 0; i--) {
    h = (h * 1103515245 + 12345) >>> 0;
    const j = h % (i + 1);
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// One practice question: pick an option, press Verify. Right: "Good job!" and why. Wrong: try again
// (after two wrong tries the explanation shows as a hint).
export default function Quiz({ item, lang = 'js', onContinue, continueLabel = 'Continue' }) {
  const progress = useProgress();
  const solved = Boolean(progress.exercises[item.id]);
  const options = useMemo(() => shuffle([item.right, ...item.wrong], item.id), [item]);
  const [picked, setPicked] = useState(solved ? item.right : null);
  const [verdict, setVerdict] = useState(solved ? 'right' : null);
  const [misses, setMisses] = useState(0);

  const verify = () => {
    if (picked == null) return;
    if (picked === item.right) { setVerdict('right'); markExercise(item.id); }
    else { setVerdict('wrong'); setMisses((m) => m + 1); }
  };
  const pick = (o) => { if (verdict === 'right') return; setPicked(o); setVerdict(null); };
  const done = verdict === 'right';

  return (
    <section className="quiz" aria-label={KIND[item.kind] || KIND.choice}>
      <div className="quiz-ask">
        <p className="quiz-kind">{KIND[item.kind] || KIND.choice}</p>
        <Markdown text={item.question} />
        {item.code && <Editor value={item.code} readOnly language={item.codeLang || lang} label="Question code (read only)" />}
      </div>
      <div className="quiz-options" role="radiogroup" aria-label="Answers">
        {options.map((o) => {
          const state = done && o === item.right ? ' right' : picked === o ? (verdict === 'wrong' ? ' wrong' : ' picked') : '';
          return (
            <button key={o} role="radio" aria-checked={picked === o} className={'quiz-opt' + state} onClick={() => pick(o)} disabled={done && o !== item.right}
              dangerouslySetInnerHTML={{ __html: marked.parseInline(o) }} />
          );
        })}
      </div>
      <div className="quiz-bar" aria-live="polite">
        {done ? <p className="quiz-msg good">✓ Good job!</p>
          : verdict === 'wrong' ? <p className="quiz-msg bad">✗ Not quite. Try another answer.</p>
          : <p className="quiz-msg">Select the correct option</p>}
        {done ? (onContinue && <button className="btn run" onClick={onContinue}>{continueLabel} →</button>)
          : <button className="btn run" onClick={verify} disabled={picked == null}>Verify</button>}
      </div>
      {item.why && (done || misses >= 2) && <div className={'quiz-why' + (done ? '' : ' hint')}><strong>{done ? 'Why: ' : 'Hint: '}</strong><Markdown text={item.why} /></div>}
    </section>
  );
}
