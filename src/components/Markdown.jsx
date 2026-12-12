import { renderMarkdown } from '../lib/lessonParser.js';

// Lesson text is written by us (not by visitors), so rendering it as HTML is safe.
export default function Markdown({ text, html }) {
  return <div className="prose" dangerouslySetInnerHTML={{ __html: html ?? renderMarkdown(text) }} />;
}
