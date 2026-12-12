import { useEffect, useRef } from 'react';
import { EditorView, basicSetup } from 'codemirror';
import { HighlightStyle, syntaxHighlighting } from '@codemirror/language';
import { tags as t } from '@lezer/highlight';
import { keymap } from '@codemirror/view';
import { EditorState, Prec } from '@codemirror/state';
import { javascript } from '@codemirror/lang-javascript';
import { html as htmlLang } from '@codemirror/lang-html';
import { css as cssLang } from '@codemirror/lang-css';
import { StreamLanguage } from '@codemirror/language';

// Terminal commands: comments, "strings", the command name and -flags get colours.
const shellLang = StreamLanguage.define({
  startState: () => ({ first: true }),
  token(stream, state) {
    if (stream.sol()) state.first = true;
    if (stream.eatSpace()) return null;
    if (stream.peek() === '#') { stream.skipToEnd(); return 'comment'; }
    if (stream.match(/^"[^"]*"?/) || stream.match(/^'[^']*'?/)) return 'string';
    if (stream.match(/^&&|^>>?/)) { state.first = true; return 'operator'; }
    if (stream.match(/^--?[\w-]+/)) return 'atom';
    stream.match(/^[^\s"'#>&]+/) || stream.next();
    if (state.first) { state.first = false; return 'keyword'; }
    return null;
  },
});
const langFor = (l) => (l === 'html' ? htmlLang() : l === 'css' ? cssLang() : l === 'git' ? shellLang : javascript());

const theme = EditorView.theme({
  '&': { fontSize: '15px', backgroundColor: 'var(--code-bg)', color: 'var(--code-ink)' },
  '.cm-content': { fontFamily: 'var(--mono)', fontVariantLigatures: 'none', fontFeatureSettings: '"liga" 0, "calt" 0', padding: '10px 0', caretColor: 'var(--accent)' },
  '.cm-gutters': { backgroundColor: 'var(--code-bg)', color: 'var(--muted)', border: 'none' },
  '.cm-activeLine, .cm-activeLineGutter': { backgroundColor: 'var(--code-active)' },
  '&.cm-focused': { outline: 'none' },
  '&.cm-focused .cm-cursor': { borderLeftColor: 'var(--accent)' },
  '.cm-selectionBackground, &.cm-focused .cm-selectionBackground': { backgroundColor: 'var(--code-select) !important' },
  '.cm-scroller': { lineHeight: '1.6' },
});

// Code colours come from CSS variables, so they work in both light and dark mode.
const colours = syntaxHighlighting(HighlightStyle.define([
  { tag: [t.keyword, t.modifier, t.operatorKeyword, t.controlKeyword, t.definitionKeyword], color: 'var(--tok-kw)' },
  { tag: [t.string, t.special(t.string), t.regexp], color: 'var(--tok-str)' },
  { tag: [t.number, t.bool, t.null, t.atom], color: 'var(--tok-num)' },
  { tag: [t.comment, t.lineComment, t.blockComment], color: 'var(--tok-com)', fontStyle: 'italic' },
  { tag: [t.function(t.variableName), t.function(t.propertyName), t.definition(t.function(t.variableName))], color: 'var(--tok-fn)' },
  { tag: [t.tagName], color: 'var(--tok-kw)' },
  { tag: [t.attributeName, t.propertyName], color: 'var(--tok-prop)' },
]), { fallback: false });

// A CodeMirror editor. `value` only sets the starting text (and resets it when `resetKey` changes).
export default function Editor({ value, onChange, onRun, language = 'js', resetKey, label, readOnly = false }) {
  const host = useRef(null);
  const view = useRef(null);
  const handlers = useRef({ onChange, onRun });
  handlers.current = { onChange, onRun };

  useEffect(() => {
    const runKeys = Prec.highest(
      keymap.of([
        { key: 'Mod-Enter', run: () => { handlers.current.onRun?.(); return true; } },
        { key: 'Shift-Enter', run: () => { handlers.current.onRun?.(); return true; } },
      ])
    );
    view.current = new EditorView({
      parent: host.current,
      state: EditorState.create({
        doc: value,
        extensions: readOnly ? [
          // Printed example: no gutter, no cursor, no editing.
          langFor(language),
          theme,
          Prec.high(colours),
          EditorView.lineWrapping,
          EditorState.readOnly.of(true),
          EditorView.editable.of(false),
          EditorView.contentAttributes.of({ 'aria-label': label || 'Example code' }),
        ] : [
          basicSetup,
          runKeys,
          langFor(language),
          theme,
          Prec.high(colours),
          EditorView.lineWrapping,
          EditorView.contentAttributes.of({ 'aria-label': label || 'Code editor' }),
          EditorView.updateListener.of((u) => {
            if (u.docChanged) handlers.current.onChange?.(u.state.doc.toString());
          }),
        ],
      }),
    });
    return () => view.current.destroy();
    // Rebuild only when asked to reset.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [resetKey, language]);

  return <div className={'editor' + (readOnly ? ' read-only' : '')} ref={host} />;
}
