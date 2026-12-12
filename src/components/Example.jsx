import { useState } from 'react';
import Editor from './Editor.jsx';
import Output from './Output.jsx';
import { useRunner } from './useRunner.js';

// A worked example: read-only code the learner studies and can run to see the result.
// They practise by writing their own version in the "Your turn" task that follows.
// lang "html": the code is a web page, and the button draws it.
export default function Example({ code, html = '', lang = 'js' }) {
  const runner = useRunner();
  const [hidden, setHidden] = useState(false);
  const isHtml = lang === 'html';
  const isGit = lang === 'git';
  const hasPage = !isGit && (isHtml || Boolean(html));
  const run = () => (setHidden(false), isGit ? runner.run({ code, html, mode: 'git' }) : isHtml
    ? runner.run({ html: code, mode: 'html', visible: true })
    : runner.run({ code, html, visible: hasPage }));

  return (
    <figure className={'example' + (isHtml ? ' html' : '')}>
      <div className="example-bar">
        <span className="example-label">{isHtml ? 'Example: read it, see the result, then write your own' : isGit ? 'Example: read the commands, run them, see what happens' : 'Example: read it, run it, then type it yourself'}</span>
        <span className="example-buttons">
          {runner.status !== 'idle' && !hidden && <button className="btn ghost small" onClick={() => setHidden(true)}>Hide result ▴</button>}
          <button className="btn small" onClick={run}>{isHtml ? '▶ Show result' : isGit ? '▶ Run commands' : '▶ Run example'}</button>
        </span>
      </div>
      {!isHtml && !isGit && html && (
        <details className="html-peek">
          <summary>See the page's HTML</summary>
          <pre><code>{html.trim()}</code></pre>
        </details>
      )}
      <Editor value={code} readOnly language={isHtml ? 'html' : isGit ? 'git' : 'js'} label="Example code (read only)" />
      {hasPage && runner.status === 'idle' && (
        <p className="preview-empty">{isHtml ? 'Press Show result to see how the browser draws this.' : 'Press Run example to load the page here.'}</p>
      )}
      {isHtml && runner.status !== 'idle' && !hidden && <p className="result-label">Result in the browser{runner.pageTitle ? <> · tab title: <strong>{runner.pageTitle}</strong></> : null}</p>}
      <div className={(hasPage ? 'preview-host' : 'hidden-host') + (hidden ? ' collapsed' : '')} ref={runner.hostRef} />
      {runner.status !== 'idle' && !hidden && (!isHtml || runner.lines.length > 0) && <Output lines={runner.lines} status={runner.status} terminal={isGit} />}
    </figure>
  );
}
