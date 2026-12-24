---
number: 4
title: Bold, Italic & Special Text
tagline: Make important words pop off the screen.
status: full
minutes: 35
---

Inside a paragraph, some words matter more than others: a warning, a key word, a bit of code. The card shows five tags that mark up words **inside** a sentence: `<strong>`, `<em>`, `<mark>`, `<small>` and `<code>`. This lesson also adds two extras for science and maths: `<sub>` and `<sup>`.

## Block elements and inline elements

So far you've used **block** elements: headings and paragraphs. Each one starts on a new line and takes up the full width.

The tags in this lesson are **inline** elements. They sit *inside* a line of text without breaking it. You'll always put them inside a block element, like a paragraph:

```html run
<p>This is a normal sentence with <strong>one strong part</strong> in the middle.</p>
```

The `<strong>` element is **nested** inside the `<p>`. As with all nesting, close the inner tag first: `</strong>` comes before `</p>`.

```quiz
--- kind
choice
--- question
Which one is an **inline** element?
--- right
`<strong>`
--- wrong
`<p>`
`<h1>`
--- why
Inline elements stay inside the line. Block elements start a new line.
```

```quiz
--- kind
choice
--- question
What does a block element like `<p>` do?
--- right
Starts on a new line and takes the full width
--- wrong
Sits inside a sentence
Hides its text
```

## `<strong>`: important words

`<strong>` marks words as **important**, serious or urgent. Browsers show them in **bold**.

```html run
<p><strong>Warning:</strong> the floor is wet.</p>
<p>Do <strong>not</strong> feed the lions.</p>
```

```try
--- lang
html
--- title
A warning sign
--- steps
1. Write a paragraph: `Danger: deep water.`
2. Make only the word `Danger:` strong.
--- starter

--- tests
test('The strong part is "Danger:"', () => expect(textOf("p strong")).toBe("Danger:"));
test('The whole sentence is "Danger: deep water."', () => expect(textOf("p")).toBe("Danger: deep water."));
--- hint
`<p><strong>Danger:</strong> deep water.</p>`
--- solution
<p><strong>Danger:</strong> deep water.</p>
```

```quiz
--- kind
choice
--- question
Which tag marks words as **important** (shown bold)?
--- right
`<strong>`
--- wrong
`<em>`
`<mark>`
```

## `<em>`: emphasis

`<em>` means **emphasis**: the word you'd say differently if you read the sentence out loud. Browsers show it in *italics*. Emphasis can change the meaning of a sentence:

```html run
<p>I <em>love</em> pizza.</p>
<p>I love <em>pizza</em>.</p>
```

The first one means "I really love it". The second means "pizza, not something else".

```try
--- lang
html
--- title
Say it with feeling
--- steps
1. Write a paragraph: `This is the best day ever!`
2. Put emphasis on the word `best`.
--- starter

--- tests
test('The emphasised word is "best"', () => expect(textOf("p em")).toBe("best"));
test("The whole sentence is right", () => expect(textOf("p")).toBe("This is the best day ever!"));
--- hint
`<p>This is the <em>best</em> day ever!</p>`
--- solution
<p>This is the <em>best</em> day ever!</p>
```

### What about `<b>` and `<i>`?

You may see `<b>` (bold) and `<i>` (italic) in older code. They change the **look** only. `<strong>` and `<em>` add **meaning**: a screen reader may say strong words with more force, and search engines understand they matter. Prefer `<strong>` and `<em>`.

```quiz
--- kind
choice
--- question
Which tag adds emphasis (shown in italics)?
--- right
`<em>`
--- wrong
`<strong>`
`<small>`
```

## `<mark>`: highlighted text

`<mark>` highlights text, like a yellow highlighter pen. Use it for words you want the reader to notice, such as search results or answers.

```html run
<p>The answer is <mark>42</mark>.</p>
```

```quiz
--- kind
choice
--- question
Which tag highlights text, like a highlighter pen?
--- right
`<mark>`
--- wrong
`<em>`
`<code>`
```

```quiz
--- kind
choice
--- question
What does `<mark>` look like by default?
--- right
A yellow background behind the text
--- wrong
Red, underlined text
Huge letters
```

## `<small>`: side notes

`<small>` is for **fine print**: side comments, copyright notes or small print in a shop.

```html run
<p>Free toy with every meal! <small>While stocks last.</small></p>
```

```quiz
--- kind
choice
--- question
Which tag is for side notes, like "Prices include tax"?
--- right
`<small>`
--- wrong
`<sub>`
`<h6>`
```

```quiz
--- kind
choice
--- question
Is `<small>` an inline element?
--- right
Yes
--- wrong
No, it is a block
It is a heading
```

## `<code>`: computer code

`<code>` shows computer code in a **monospace** font, where every letter is the same width, like in your editor. Programmers use it all the time when writing about code.

```html run
<p>To make a paragraph, use the <code>&lt;p&gt;</code> tag.</p>
<p>In JavaScript, <code>let x = 5;</code> makes a variable.</p>
```

Notice `&lt;` and `&gt;` in the first line. If you type `<p>` inside your text, the browser thinks it's a real tag! So HTML has special codes called **entities** for these characters: `&lt;` shows `<` and `&gt;` shows `>`. There's also `&amp;` for `&`.

```try
--- lang
html
--- title
Mission status
--- steps
1. Write a paragraph: `Status: Ready`, and highlight the word `Ready` with `<mark>`.
2. Write a second paragraph: `Type launch() to start.`, with `launch()` inside `<code>`.
--- starter

--- tests
test('"Ready" is highlighted', () => expect(textOf("mark")).toBe("Ready"));
test('"launch()" is marked as code', () => expect(textOf("code")).toBe("launch()"));
test("Both sentences are right", () => expect(findAll("p").map((p) => p.textContent.trim())).toEqual(["Status: Ready", "Type launch() to start."]));
--- hint
`<p>Status: <mark>Ready</mark></p>` and `<p>Type <code>launch()</code> to start.</p>`
--- solution
<p>Status: <mark>Ready</mark></p>
<p>Type <code>launch()</code> to start.</p>
```

```quiz
--- kind
choice
--- question
Which tag shows computer code inside a sentence?
--- right
`<code>`
--- wrong
`<pre>`
`<p>`
```

## `<sub>` and `<sup>`: low and high text

`<sub>` (subscript) puts text a little **lower**, and `<sup>` (superscript) puts it a little **higher**. They're used in science, maths and dates:

```html run
<p>Water is H<sub>2</sub>O.</p>
<p>3<sup>2</sup> = 9</p>
<p>The 1<sup>st</sup> of May</p>
```

```quiz
--- kind
fill
--- question
Fill in the tag to write "x squared" (x²).
--- code
x<___>2</___>
--- right
`sup`
--- wrong
`sub`
`small`
```

```quiz
--- kind
choice
--- question
Which tag writes the 2 in H₂O?
--- right
`<sub>`
--- wrong
`<sup>`
`<code>`
```

## Tags inside tags

You can combine these tags. The rule is always the same: close them in the reverse order you opened them, like closing boxes inside boxes.

```html run
<p><strong>Remember: <em>always</em> close your tags!</strong></p>
```

`<em>` opened last, so it closes first: `</em>` comes before `</strong>`.

```quiz
--- kind
choice
--- question
Which line makes a word both bold and italic, correctly?
--- right
`<strong><em>Wow</em></strong>`
--- wrong
`<strong><em>Wow</strong></em>`
`<strong em>Wow</strong em>`
```

```quiz
--- kind
choice
--- question
Can you put `<strong>` inside a `<p>`?
--- right
Yes, inline tags go inside paragraphs
--- wrong
No, never
Only in the `<head>`
```

## Common mistakes

**1. Crossing tags.** `<strong><em>Hi</strong></em>` crosses the boxes. Close in reverse order: `<strong><em>Hi</em></strong>`.

**2. Making everything strong.** If every word is important, none of them is. Use `<strong>` for the few words that really matter.

**3. Choosing a tag for its look.** Don't use `<em>` just to get italics, or `<mark>` just to get yellow. Choose the tag that matches the meaning. The look can be changed with CSS.

**4. Typing `<` in normal text.** Write `&lt;` instead, or the browser treats it as the start of a tag.

```quiz
--- kind
choice
--- question
Why use `<strong>` instead of just making text bold with CSS?
--- right
`<strong>` also tells screen readers the words are important
--- wrong
CSS can't make text bold
`<strong>` is faster
```

## Recap

- Inline elements sit inside a line of text, inside a block element like `<p>`.
- `<strong>` = important (bold). `<em>` = emphasis (italic).
- `<mark>` = highlighted. `<small>` = fine print. `<code>` = computer code.
- `<sub>` sits low, `<sup>` sits high.
- `&lt;` and `&gt;` show `<` and `>` as text.

Next up is **Topic 5: Links**, where your pages connect to the rest of the web.

```exercise
--- lang
html
--- title
Make it strong
--- case
A sign on a website must warn people. Write a paragraph `Stop here.` where the word `Stop` is marked as important with `<strong>`.
--- steps
1. Write a paragraph: `Stop here.`
2. Make the word `Stop` strong.
--- starter

--- tests
test('"Stop" is strong', () => expect(textOf("p strong")).toBe("Stop"));
test("The sentence is right", () => expect(textOf("p")).toBe("Stop here."));
--- hint
`<p><strong>Stop</strong> here.</p>`
--- solution
<p><strong>Stop</strong> here.</p>
```

```exercise
--- lang
html
--- title
Add emphasis
--- case
A teacher is praising a student. Write a paragraph `You did a great job!` and put emphasis on the word `great`.
--- steps
1. Write a paragraph: `You did a great job!`
2. Put emphasis on `great`.
--- starter

--- tests
test('"great" is emphasised', () => expect(textOf("p em")).toBe("great"));
test("The sentence is right", () => expect(textOf("p")).toBe("You did a great job!"));
--- hint
`<em>great</em>` inside the paragraph.
--- solution
<p>You did a <em>great</em> job!</p>
```

```exercise
--- lang
html
--- title
Highlight the answer
--- case
A quiz page highlights the answer like a highlighter pen. Write a paragraph `The capital of France is Paris.` and highlight `Paris` with `<mark>`.
--- steps
1. Write a paragraph: `The capital of France is Paris.`
2. Highlight `Paris` with `<mark>`.
--- starter

--- tests
test('"Paris" is highlighted', () => expect(textOf("p mark")).toBe("Paris"));
test("The sentence is right", () => expect(textOf("p")).toBe("The capital of France is Paris."));
--- hint
`<mark>Paris</mark>`, with the full stop outside the mark.
--- solution
<p>The capital of France is <mark>Paris</mark>.</p>
```

```exercise
--- lang
html
--- title
The small print
--- case
A competition page needs its small print. Write a paragraph `Win a bike! Ask a grown-up first.`, with `Ask a grown-up first.` inside `<small>`.
--- steps
1. Write a paragraph: `Win a bike! Ask a grown-up first.`
2. Put `Ask a grown-up first.` inside `<small>`.
--- starter

--- tests
test('The small part is "Ask a grown-up first."', () => expect(textOf("p small")).toBe("Ask a grown-up first."));
test("The paragraph is right", () => expect(textOf("p")).toBe("Win a bike! Ask a grown-up first."));
--- hint
`<p>Win a bike! <small>Ask a grown-up first.</small></p>`
--- solution
<p>Win a bike! <small>Ask a grown-up first.</small></p>
```

```exercise
--- lang
html
--- title
Show some code
--- case
A coding tutorial mentions some code in a sentence. Write a paragraph `Use console.log() to print.` with `console.log()` inside `<code>`.
--- steps
1. Write a paragraph: `Use console.log() to print.`
2. Put `console.log()` inside `<code>`.
--- starter

--- tests
test('"console.log()" is marked as code', () => expect(textOf("p code")).toBe("console.log()"));
test("The sentence is right", () => expect(textOf("p")).toBe("Use console.log() to print."));
--- hint
`<code>console.log()</code>`
--- solution
<p>Use <code>console.log()</code> to print.</p>
```

```exercise
--- lang
html
--- title
Science and maths
--- case
A science page needs a chemical formula and a maths sum. Write a paragraph `CO2` with the `2` as subscript, and a paragraph `5 squared is 52 = 25` with the second `2` as superscript.
--- steps
1. Write a paragraph: `CO2` with the `2` as subscript.
2. Write a paragraph: `5 squared is 52 = 25` with the second `2` as superscript.
--- starter

--- tests
test("The first paragraph has a subscript 2", () => { expect(findAll("p")[0]?.textContent.trim()).toBe("CO2"); expect(textOf("p sub")).toBe("2"); });
test("The second paragraph has a superscript 2", () => { expect(findAll("p")[1]?.textContent.trim()).toBe("5 squared is 52 = 25"); expect(textOf("p sup")).toBe("2"); });
--- hint
`<p>CO<sub>2</sub></p>` and `<p>5 squared is 5<sup>2</sup> = 25</p>`
--- solution
<p>CO<sub>2</sub></p>
<p>5 squared is 5<sup>2</sup> = 25</p>
```

```exercise
--- lang
html
--- title
Uncross the tags
--- case
The closing tags here are in the wrong order, so the boxes cross. Tags close in the reverse order they open: fix it so `</em>` closes before `</strong>`.
--- prompt
The closing tags are in the wrong order, so the boxes cross.
--- steps
1. Fix the order so `</em>` closes before `</strong>`.
--- starter
<p><strong>Be <em>very</strong></em> careful.</p>
--- tests
test("The tags close in the right order", () => check(/<strong>Be <em>very<\/em><\/strong>/.test(source()), "Close the inner tag first: </em> then </strong>."));
test('"very" is emphasised inside the strong part', () => expect(textOf("strong em")).toBe("very"));
--- hint
The last tag opened is the first one closed.
--- solution
<p><strong>Be <em>very</em></strong> careful.</p>
```

```exercise
--- lang
html
--- title
Show a tag as text
--- case
A tutorial needs to show a tag as text, not use it. Write a paragraph that shows `Use <h1> for titles.` on the page, writing `&lt;` and `&gt;` for the angle brackets so the browser doesn't treat it as a real tag.
--- steps
1. Write a paragraph that shows this on the page: `Use <h1> for titles.`
2. Use `&lt;` and `&gt;` so the browser doesn't think it's a real tag.
--- starter

--- tests
test("The page shows the text exactly", () => expect(textOf("p")).toBe("Use <h1> for titles."));
test("There is no real h1 on the page", () => expect(find("h1")).toBe(null));
--- hint
`<p>Use &lt;h1&gt; for titles.</p>`
--- solution
<p>Use &lt;h1&gt; for titles.</p>
```

```exercise
--- lang
html
--- title
Mix them
--- case
A notice needs two styles at once. Write a paragraph `Note: this is very important.` where `Note:` is strong and `very` has emphasis.
--- steps
1. Write a paragraph: `Note: this is very important.`
2. Make `Note:` strong.
3. Put emphasis on `very`.
--- starter

--- tests
test('"Note:" is strong', () => expect(textOf("p strong")).toBe("Note:"));
test('"very" is emphasised', () => expect(textOf("p em")).toBe("very"));
test("The sentence is right", () => expect(textOf("p")).toBe("Note: this is very important."));
--- hint
Two separate inline tags in the same paragraph.
--- solution
<p><strong>Note:</strong> this is <em>very</em> important.</p>
```

```exercise
--- lang
html
--- title
Challenge: space mission
--- case
Mission control needs a page. An `<h1>` `Space Mission`; a paragraph `Warning: Bring extra fuel!` with `Warning:` strong and `extra` emphasised; a paragraph `Status: Ready launch()` with `Ready` highlighted and `launch()` as code; and a paragraph `Mission #1` inside `<small>`.
--- steps
1. An `<h1>`: `Space Mission`.
2. A paragraph: `Warning: Bring extra fuel!` with `Warning:` strong and `extra` emphasised.
3. A paragraph: `Status: Ready launch()` with `Ready` highlighted and `launch()` as code.
4. A paragraph: `Mission #1` inside `<small>`.
--- starter

--- tests
test('The h1 says "Space Mission"', () => expect(textOf("h1")).toBe("Space Mission"));
test("Paragraph 1 has the strong and emphasised words", () => { const p = findAll("p")[0]; expect(p?.querySelector("strong")?.textContent.trim()).toBe("Warning:"); expect(p?.querySelector("em")?.textContent.trim()).toBe("extra"); });
test("Paragraph 2 has the highlight and the code", () => { const p = findAll("p")[1]; expect(p?.querySelector("mark")?.textContent.trim()).toBe("Ready"); expect(p?.querySelector("code")?.textContent.trim()).toBe("launch()"); });
test('Paragraph 3 is small print: "Mission #1"', () => expect(findAll("p")[2]?.querySelector("small")?.textContent.trim()).toBe("Mission #1"));
--- hint
This is the card's example. Build one paragraph at a time.
--- solution
<h1>Space Mission</h1>
<p><strong>Warning:</strong> Bring <em>extra</em> fuel!</p>
<p>Status: <mark>Ready</mark> <code>launch()</code></p>
<p><small>Mission #1</small></p>
```
