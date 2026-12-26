---
number: 14
title: The DOM & Events
tagline: Make your page react to clicks!
status: full
minutes: 15
---

JavaScript can **change your web page**, and **react** when someone clicks. Let's make buttons that do things!

## Find a thing on the page

```video
--- src
dom-events.mp4
--- title
Your page is a tree of boxes
--- length
1 min 25 s
```

Give your HTML tag an `id`. Then find it:

```page
--- html
<h1 id="title">Ready to play?</h1>
--- js
const title = document.getElementById("title");
title.innerText = "Let's go!";
```

| Code | Job |
| --- | --- |
| `document.getElementById("title")` | find the tag with `id="title"` |
| `.innerText = "Hi"` | change its words |

```try
--- title
Change the words
--- steps
1. Type `const greeting = document.getElementById("greeting");`
2. Type `greeting.innerText = "Welcome back!";`
--- starter

--- tests
test('The heading says "Welcome back!"', () => expect(document.getElementById("greeting").innerText).toBe("Welcome back!"));
--- hint
Copy the two lines from the steps.
--- solution
const greeting = document.getElementById("greeting");
greeting.innerText = "Welcome back!";
--- html
<h1 id="greeting">Hello</h1>
```

```quiz
--- kind
choice
--- question
Which line finds `<h1 id="title">`?
--- right
`document.getElementById("title")`
--- wrong
`document.getElementById("h1")`
`find(title)`
```

## Click!

`addEventListener("click", ...)` means: **when** it's clicked, do this.

```page
--- html
<h1 id="title">Ready to play?</h1>
<button id="playBtn">Play</button>
--- js
const btn = document.getElementById("playBtn");
const title = document.getElementById("title");

btn.addEventListener("click", () => {
  title.innerText = "Game Started!";
});
```

Run it, then click **Play**!

```try
--- title
Surprise button
--- steps
1. Find the button: `const btn = document.getElementById("btn");`
2. Find the text: `const msg = document.getElementById("msg");`
3. Type `btn.addEventListener("click", () => {`
4. Inside: `msg.innerText = "Surprise!";` Then close with `});`
--- starter

--- tests
test('Clicking shows "Surprise!"', () => { document.getElementById("btn").click(); expect(document.getElementById("msg").innerText).toBe("Surprise!"); });
--- hint
Look at the Play example in Learn. It has the same shape.
--- solution
const btn = document.getElementById("btn");
const msg = document.getElementById("msg");
btn.addEventListener("click", () => {
  msg.innerText = "Surprise!";
});
--- html
<button id="btn">🎁</button>
<p id="msg">Click the box</p>
```

```quiz
--- kind
fill
--- question
Fill in the gap so it runs on a click.
--- code
button.addEventListener("___", () => {
  console.log("Yay!");
});
--- right
`click`
--- wrong
`tap`
`push`
```

## Colours

Change how things look with `.style`:

```page
--- html
<p id="box">Style me!</p>
--- js
const box = document.getElementById("box");
box.style.color = "white";
box.style.backgroundColor = "purple";
```

```quiz
--- kind
choice
--- question
Which line makes the page background pink?
--- right
`document.body.style.backgroundColor = "pink";`
--- wrong
`document.body.colour = pink;`
`pink = document.body;`
```

```quiz
--- kind
choice
--- question
How do you write `background-color` in JavaScript?
--- right
`backgroundColor`
--- wrong
`background-color`
`BackgroundColour`
```

## What you learned

- `document.getElementById("id")` finds a tag.
- `.innerText` changes its words. `.style` changes its look.
- `addEventListener("click", () => { })` reacts to clicks.

```exercise
--- title
Online
--- case
The chat app says you're offline. Change the paragraph `status` to say `Online`.
--- steps
1. Change the paragraph `status` to say `Online`.
--- starter

--- tests
test('It says "Online"', () => expect(document.getElementById("status").innerText).toBe("Online"));
--- hint
`document.getElementById("status").innerText = "Online";`
--- solution
document.getElementById("status").innerText = "Online";
--- html
<p id="status">Offline</p>
```

```exercise
--- title
Red text
--- case
Danger! Make the text of the paragraph `warn` red.
--- steps
1. Find the paragraph `warn`.
2. Make its text red: `.style.color = "red"`.
--- starter

--- tests
test("The text is red", () => expect(document.getElementById("warn").style.color).toBe("red"));
--- hint
`document.getElementById("warn").style.color = "red";`
--- solution
const warn = document.getElementById("warn");
warn.style.color = "red";
--- html
<p id="warn">Danger!</p>
```

```exercise
--- title
Say hi
--- case
When the button `hiBtn` is clicked, the paragraph `out` should say `Hi there!`.
--- steps
1. When the button `hiBtn` is clicked, change the paragraph `out` to `Hi there!`.
--- starter

--- tests
test("Before clicking, nothing changes", () => expect(document.getElementById("out").innerText).toBe("..."));
test('After clicking, it says "Hi there!"', () => { document.getElementById("hiBtn").click(); expect(document.getElementById("out").innerText).toBe("Hi there!"); });
--- hint
Use `addEventListener("click", () => { ... })` on the button.
--- solution
const hiBtn = document.getElementById("hiBtn");
const out = document.getElementById("out");
hiBtn.addEventListener("click", () => {
  out.innerText = "Hi there!";
});
--- html
<button id="hiBtn">Say hi</button>
<p id="out">...</p>
```

```exercise
--- title
Light switch
--- case
Make a lamp! When the button `lamp` is clicked, the page background turns yellow.
--- steps
1. When the button `lamp` is clicked, make the page background yellow:
2. `document.body.style.backgroundColor = "yellow";`
--- starter

--- tests
test("Clicking makes the page yellow", () => { document.getElementById("lamp").click(); expect(document.body.style.backgroundColor).toBe("yellow"); });
--- hint
Put the line from step 2 inside a click listener.
--- solution
const lamp = document.getElementById("lamp");
lamp.addEventListener("click", () => {
  document.body.style.backgroundColor = "yellow";
});
--- html
<button id="lamp">💡 Light on</button>
```

```exercise
--- title
Click counter
--- case
Count the clicks! Start `count` at `0`. Every time `btn` is clicked, add 1 and show `count` in `num`.
--- steps
1. Make `let count = 0;`
2. When `btn` is clicked, do `count++;` and show `count` in `num`.
--- starter

--- tests
test("Clicking 3 times shows 3", () => { const b = document.getElementById("btn"); b.click(); b.click(); b.click(); expect(document.getElementById("num").innerText).toBe("3"); });
--- hint
Inside the click: `count++;` then `num.innerText = count;`
--- solution
const btn = document.getElementById("btn");
const num = document.getElementById("num");
let count = 0;
btn.addEventListener("click", () => {
  count++;
  num.innerText = count;
});
--- html
<button id="btn">Click me</button>
<p id="num">0</p>
```

```exercise
--- title
Challenge: name tag
--- case
Make a name tag! When `goBtn` is clicked, read the name typed in the input `nameBox`, and show `"Hello, "` + the name + `"!"` in the paragraph `tag`.
--- steps
1. When `goBtn` is clicked, read what's typed in the input `nameBox` with `.value`.
2. Show `"Hello, " + nameBox.value + "!"` in the paragraph `tag`.
--- starter

--- tests
test('Typing Zara and clicking shows "Hello, Zara!"', () => { document.getElementById("nameBox").value = "Zara"; document.getElementById("goBtn").click(); expect(document.getElementById("tag").innerText).toBe("Hello, Zara!"); });
--- hint
Read `nameBox.value` **inside** the click.
--- solution
const nameBox = document.getElementById("nameBox");
const tag = document.getElementById("tag");
document.getElementById("goBtn").addEventListener("click", () => {
  tag.innerText = "Hello, " + nameBox.value + "!";
});
--- html
<input id="nameBox" placeholder="Your name">
<button id="goBtn">Go</button>
<p id="tag"></p>
```
