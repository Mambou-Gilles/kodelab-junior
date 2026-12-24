---
number: 4
title: Bold, Italic & Special Text
tagline: Make important words pop!
status: full
minutes: 15
---

Some words are extra important. These tags go **inside** a paragraph to make words stand out.

## Bold and italic

| Tag | Looks like | Use it for |
| --- | --- | --- |
| `<strong>` | **bold** | Important words |
| `<em>` | *italic* | Words you say with feeling |

```html run
<p><strong>Warning:</strong> the floor is wet.</p>
<p>I <em>love</em> pizza.</p>
```

Close the inside tag before the `</p>`.

```try
--- lang
html
--- title
Danger!
--- steps
1. Write a paragraph: `Danger: deep water.`
2. Make `Danger:` strong.
--- starter

--- tests
test('"Danger:" is strong', () => expect(textOf("p strong")).toBe("Danger:"));
test("The sentence is right", () => expect(textOf("p")).toBe("Danger: deep water."));
--- hint
`<p><strong>Danger:</strong> deep water.</p>`
--- solution
<p><strong>Danger:</strong> deep water.</p>
```

```quiz
--- kind
choice
--- question
Which tag makes words important (bold)?
--- right
`<strong>`
--- wrong
`<em>`
`<small>`
```

## Highlight, small and code

| Tag | Does |
| --- | --- |
| `<mark>` | Highlights like a yellow pen |
| `<small>` | Small side notes |
| `<code>` | Computer code font |

```html run
<p>The answer is <mark>42</mark>.</p>
<p>Free toy! <small>While stocks last.</small></p>
<p>Type <code>start()</code> to play.</p>
```

```try
--- lang
html
--- title
Highlight it
--- steps
1. Write a paragraph: `Status: Ready`
2. Highlight `Ready` with `<mark>`.
--- starter

--- tests
test('"Ready" is highlighted', () => expect(textOf("p mark")).toBe("Ready"));
test("The sentence is right", () => expect(textOf("p")).toBe("Status: Ready"));
--- hint
`<p>Status: <mark>Ready</mark></p>`
--- solution
<p>Status: <mark>Ready</mark></p>
```

```quiz
--- kind
choice
--- question
Which tag is like a yellow highlighter pen?
--- right
`<mark>`
--- wrong
`<code>`
`<small>`
```

## What you learned

- `<strong>` = important, `<em>` = feeling.
- `<mark>` = highlight, `<small>` = side note, `<code>` = code.
- These go **inside** a paragraph.

```exercise
--- lang
html
--- title
Strong word
--- case
A sign says `Stop here.` Make the word `Stop` strong.
--- steps
1. Write a paragraph: `Stop here.`
2. Make `Stop` strong.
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
With feeling
--- case
Cheer for a friend! Write `You did a great job!` and put `<em>` around `great`.
--- steps
1. Write a paragraph: `You did a great job!`
2. Put `<em>` around `great`.
--- starter

--- tests
test('"great" is in <em>', () => expect(textOf("p em")).toBe("great"));
test("The sentence is right", () => expect(textOf("p")).toBe("You did a great job!"));
--- hint
`<em>great</em>`
--- solution
<p>You did a <em>great</em> job!</p>
```

```exercise
--- lang
html
--- title
Yellow pen
--- case
Who won? Write `The winner is Mia.` and highlight `Mia` with `<mark>`.
--- steps
1. Write a paragraph: `The winner is Mia.`
2. Highlight `Mia` with `<mark>`.
--- starter

--- tests
test('"Mia" is highlighted', () => expect(textOf("p mark")).toBe("Mia"));
test("The sentence is right", () => expect(textOf("p")).toBe("The winner is Mia."));
--- hint
`<mark>Mia</mark>`, then the full stop.
--- solution
<p>The winner is <mark>Mia</mark>.</p>
```

```exercise
--- lang
html
--- title
Tiny note
--- case
A tiny note: write `Win a bike! Ask a grown-up.` and put `Ask a grown-up.` inside `<small>`.
--- steps
1. Write a paragraph: `Win a bike! Ask a grown-up.`
2. Put `Ask a grown-up.` inside `<small>`.
--- starter

--- tests
test('The small part is "Ask a grown-up."', () => expect(textOf("p small")).toBe("Ask a grown-up."));
--- hint
`<small>Ask a grown-up.</small>`
--- solution
<p>Win a bike! <small>Ask a grown-up.</small></p>
```

```exercise
--- lang
html
--- title
Code font
--- case
A game tells you a code word. Write `Type jump() to jump.` and put `jump()` inside `<code>`.
--- steps
1. Write a paragraph: `Type jump() to jump.`
2. Put `jump()` inside `<code>`.
--- starter

--- tests
test('"jump()" is in <code>', () => expect(textOf("p code")).toBe("jump()"));
test("The sentence is right", () => expect(textOf("p")).toBe("Type jump() to jump."));
--- hint
`<code>jump()</code>`
--- solution
<p>Type <code>jump()</code> to jump.</p>
```

```exercise
--- lang
html
--- title
Challenge: mix them
--- case
Write `Note: this is very important.` with `Note:` strong, and `<em>` around `very`.
--- steps
1. Write a paragraph: `Note: this is very important.`
2. Make `Note:` strong and put `<em>` around `very`.
--- starter

--- tests
test('"Note:" is strong', () => expect(textOf("p strong")).toBe("Note:"));
test('"very" is in <em>', () => expect(textOf("p em")).toBe("very"));
test("The sentence is right", () => expect(textOf("p")).toBe("Note: this is very important."));
--- hint
`<p><strong>Note:</strong> this is <em>very</em> important.</p>`
--- solution
<p><strong>Note:</strong> this is <em>very</em> important.</p>
```
