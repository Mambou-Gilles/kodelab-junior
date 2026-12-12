// Getting ready: what you need, and how to set up VS Code to build on your own computer.
export default function GetReady() {
  return (
    <article className="ready">
      <section className="course-hero">
        <div className="wrap">
          <p className="crumb"><a href="#">← Home</a></p>
          <h1>Getting ready</h1>
          <p className="lede">
            Everything you need before you start, and how to set up your own computer for coding when you're ready to
            build projects outside this site.
          </p>
        </div>
      </section>

      <div className="wrap ready-body">
        <nav className="ready-toc" aria-label="On this page">
          <a href="#get-ready" onClick={(e) => { e.preventDefault(); document.getElementById('start-now')?.scrollIntoView({ behavior: 'smooth' }); }}>1. You can start right now</a>
          <a href="#get-ready" onClick={(e) => { e.preventDefault(); document.getElementById('vscode')?.scrollIntoView({ behavior: 'smooth' }); }}>2. Install VS Code</a>
          <a href="#get-ready" onClick={(e) => { e.preventDefault(); document.getElementById('folder')?.scrollIntoView({ behavior: 'smooth' }); }}>3. Your first project folder</a>
          <a href="#get-ready" onClick={(e) => { e.preventDefault(); document.getElementById('extensions')?.scrollIntoView({ behavior: 'smooth' }); }}>4. Helpful extras</a>
          <a href="#get-ready" onClick={(e) => { e.preventDefault(); document.getElementById('github')?.scrollIntoView({ behavior: 'smooth' }); }}>5. GitHub</a>
          <a href="#get-ready" onClick={(e) => { e.preventDefault(); document.getElementById('checklist')?.scrollIntoView({ behavior: 'smooth' }); }}>6. Ready checklist</a>
        </nav>

        <div className="ready-main">
          <section id="start-now">
            <h2>1. You can start right now</h2>
            <p>
              You don't need to install anything to use Kodelab Junior. Every lesson has its own editor, and your code
              runs right on the page. All you need is:
            </p>
            <ul>
              <li>A computer, laptop or tablet. A keyboard makes typing code much easier.</li>
              <li>A modern web browser: <strong>Chrome</strong>, <strong>Edge</strong>, <strong>Firefox</strong> or <strong>Safari</strong>.</li>
              <li>Some curiosity, and a little time each day. 20 minutes is plenty.</li>
            </ul>
            <p className="note">
              Your progress is saved in <strong>this browser on this device</strong>. If you switch to a different
              computer or browser, it starts fresh.
            </p>
            <div className="ready-cta">
              <a className="btn run" href="#learn-html">Start the HTML course →</a>
              <a className="btn ghost" href="#playground">Try the playground</a>
            </div>
          </section>

          <section id="vscode">
            <h2>2. Install VS Code (optional)</h2>
            <p>
              When you want to build your own projects, with files and folders on your computer, you'll need a
              <strong> code editor</strong>. <strong>Visual Studio Code</strong> (VS Code) is free and used by millions of
              developers. It colours your code, spots mistakes and fills in tags for you.
            </p>
            <p className="note">👋 <strong>Ask a parent, carer or teacher</strong> before you download and install anything.</p>
            <ol className="steps">
              <li>
                <strong>Go to the official website:</strong> <a href="https://code.visualstudio.com" target="_blank" rel="noreferrer">code.visualstudio.com</a>.
                Only download it from there: other sites might give you something unsafe.
              </li>
              <li><strong>Press the download button.</strong> The site usually picks the right version for your computer.</li>
              <li>
                <strong>Install it:</strong>
                <table>
                  <thead><tr><th>Your computer</th><th>What to do</th></tr></thead>
                  <tbody>
                    <tr><td>Windows</td><td>Open the downloaded installer. Accept the agreement and keep pressing <em>Next</em>. On the "Additional tasks" screen, tick <em>Add "Open with Code" action</em> and leave <em>Add to PATH</em> ticked. Then press <em>Install</em>.</td></tr>
                    <tr><td>Mac</td><td>Open the downloaded file, then drag <em>Visual Studio Code</em> into your <em>Applications</em> folder.</td></tr>
                    <tr><td>Linux</td><td>Download the <em>.deb</em> (Ubuntu, Debian) or <em>.rpm</em> (Fedora) file and open it with your software installer.</td></tr>
                    <tr><td>Chromebook or tablet</td><td>VS Code may not install. That's fine: keep using the editors on this site.</td></tr>
                  </tbody>
                </table>
              </li>
              <li><strong>Open VS Code.</strong> You'll see a welcome page. You can close it.</li>
            </ol>
          </section>

          <section id="folder">
            <h2>3. Your first project folder</h2>
            <p>Every project lives in its own <strong>folder</strong>. Let's make one and build a tiny web page in it.</p>
            <ol className="steps">
              <li><strong>Make a folder</strong> somewhere easy to find, like your <em>Documents</em>, and call it <code>kodelab-projects</code>. Inside it, make another folder called <code>my-first-site</code>.</li>
              <li><strong>Open the folder in VS Code:</strong> choose <em>File → Open Folder…</em> and pick <code>my-first-site</code>. If VS Code asks whether you trust the folder, say yes: you made it.</li>
              <li><strong>Make a file:</strong> choose <em>File → New File…</em> and name it <code>index.html</code>. Web pages often use this name for the main page.</li>
              <li>
                <strong>Type the page.</strong> Type <code>!</code> and press <kbd>Enter</kbd>: VS Code fills in a whole HTML page for you. Then put a heading inside the <code>&lt;body&gt;</code>:
                <pre><code>{`<body>
  <h1>Hello from my computer!</h1>
</body>`}</code></pre>
              </li>
              <li><strong>Save</strong> with <kbd>Ctrl</kbd> + <kbd>S</kbd> (or <kbd>Cmd</kbd> + <kbd>S</kbd> on a Mac).</li>
              <li><strong>Open it in your browser:</strong> find <code>index.html</code> in your folder and double-click it. Your page appears!</li>
              <li><strong>Change, save, refresh.</strong> Edit the heading, save, then refresh the browser (<kbd>F5</kbd>) to see the change.</li>
            </ol>
            <p>
              <strong>Adding JavaScript:</strong> make a second file, <code>script.js</code>, and connect it by adding this
              line just before <code>&lt;/body&gt;</code>:
            </p>
            <pre><code>{`<script src="script.js"></script>`}</code></pre>
            <p>
              To see <code>console.log</code> messages from your own files, open the browser's <strong>Developer Tools</strong>
              with <kbd>F12</kbd> (or right-click the page and choose <em>Inspect</em>), then click the <em>Console</em> tab.
            </p>
          </section>

          <section id="extensions">
            <h2>4. Helpful extras</h2>
            <p>VS Code can be improved with free <strong>extensions</strong>. Click the Extensions icon on the left (four little squares), search for a name, and press <em>Install</em>. Two good ones to start with:</p>
            <table>
              <thead><tr><th>Extension</th><th>What it does</th></tr></thead>
              <tbody>
                <tr><td><strong>Live Server</strong></td><td>Opens your page and refreshes it every time you save. Right-click <code>index.html</code> and choose <em>Open with Live Server</em>.</td></tr>
                <tr><td><strong>Prettier</strong></td><td>Tidies your code's spacing so it's easy to read.</td></tr>
              </tbody>
            </table>
            <h3>Shortcuts worth learning</h3>
            <table>
              <thead><tr><th>Shortcut (Windows / Mac)</th><th>Does</th></tr></thead>
              <tbody>
                <tr><td><kbd>Ctrl</kbd>+<kbd>S</kbd> / <kbd>Cmd</kbd>+<kbd>S</kbd></td><td>Save</td></tr>
                <tr><td><kbd>Ctrl</kbd>+<kbd>Z</kbd> / <kbd>Cmd</kbd>+<kbd>Z</kbd></td><td>Undo a mistake</td></tr>
                <tr><td><kbd>Ctrl</kbd>+<kbd>/</kbd> / <kbd>Cmd</kbd>+<kbd>/</kbd></td><td>Turn a line into a comment, or back</td></tr>
                <tr><td><kbd>F12</kbd></td><td>Open the browser's Developer Tools</td></tr>
              </tbody>
            </table>
          </section>

          <section id="github">
            <h2>5. GitHub (optional, for later)</h2>
            <p>
              <strong>GitHub</strong> is a website where developers save their projects online, keep every version, and share
              them. It can even put your website on the internet for free, with <strong>GitHub Pages</strong>. This very site
              is published that way!
            </p>
            <ul>
              <li>You need to be <strong>13 or older</strong> to have your own GitHub account. If you're younger, a parent or teacher can help.</li>
              <li><strong>Git</strong> is the tool that saves the versions; <strong>GitHub</strong> is the website that stores them. The <a href="#learn-git">Git &amp; GitHub course</a> teaches both, with a practice terminal right on the page.</li>
              <li>To use Git on your own computer, get it free from <strong>git-scm.com</strong> (Topic 2 of the course shows how).</li>
              <li>You don't need a GitHub account for any lesson on this site: the Git course uses a pretend GitHub.</li>
            </ul>
          </section>

          <section id="checklist">
            <h2>6. Ready checklist</h2>
            <ul className="checklist">
              <li>✅ I have a browser, and I've chosen <strong>Kids</strong> or <strong>Coder</strong> at the top.</li>
              <li>✅ I know my progress is saved in this browser.</li>
              <li>⭐ (Optional) I installed VS Code and opened my first <code>index.html</code>.</li>
              <li>⭐ (Optional) I know what GitHub is for.</li>
            </ul>
            <div className="ready-cta">
              <a className="btn run big" href="#learn-html">Start HTML →</a>
              <a className="btn ghost big" href="#learn-js">Start JavaScript</a>
            </div>
          </section>
        </div>
      </div>
    </article>
  );
}
