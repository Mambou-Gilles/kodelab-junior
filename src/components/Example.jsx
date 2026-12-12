import Editor from './Editor.jsx';
import Output from './Output.jsx';
import { useRunner } from './useRunner.js';

// A worked example: read-only code the learner studies and can run to see the result.
// They practise by typing their own version in the "Your turn" task that follows.
export default function Example({ code, html = '' }) {
  const runner = useRunner();
  const hasPage = Boolean(html);
  const run = () => runner.run({ code, html, visible: hasPage });

  return (
    <figure className="example">
      <div className="example-bar">
        <span className="example-label">Example: read it, run it, then type it yourself</span>
        <button className="btn small" onClick={run}>▶ Run example</button>
      </div>
      {hasPage && (
        <details className="html-peek">
          <summary>See the page's HTML</summary>
          <pre><code>{html.trim()}</code></pre>
        </details>
      )}
      <Editor value={code} readOnly label="Example code (read only)" />
      {hasPage && runner.status === 'idle' && <p className="preview-empty">Press Run example to load the page here.</p>}
      <div className={hasPage ? 'preview-host' : 'hidden-host'} ref={runner.hostRef} />
      {runner.status !== 'idle' && <Output lines={runner.lines} status={runner.status} />}
    </figure>
  );
}
