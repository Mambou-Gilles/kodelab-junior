---
number: 14
title: The DOM & Events
tagline: Make web pages react when people click and type.
status: full
minutes: 55
---

The card shows a robot pressing a big Play button, and the heading changes to "Game Started!". So far, your code has only printed to the console. Now it reaches out and **changes the web page** itself, and **reacts** when someone clicks or types. This is where JavaScript stops being a calculator and starts making real, interactive websites.

**Examples in this lesson have a real page.** Press **Run example**, then click and type in the preview. In the **Your turn** tasks in Practice, the page is already built for you: you write the JavaScript that brings it to life.

## What is the DOM?

```video
--- src
dom-events.mp4
--- title
Your page is a tree of boxes
--- length
1 min 25 s
```

When a browser loads HTML, it turns every tag into an **object** that JavaScript can use. All those objects together are called the **DOM** (Document Object Model). It's shaped like a family tree:

```
document
└── body
    ├── h1  "Ready to play?"
    └── button  "Play"
```

Each object is called an **element**. The whole page is available through one variable that always exists: `document`.

```quiz
--- kind
choice
--- question
What is the DOM?
--- right
The browser's live model of the page, that JavaScript can read and change
--- wrong
A special kind of CSS
A list of every website
--- why
DOM stands for Document Object Model.
```

```quiz
--- kind
choice
--- question
Which object is the whole page, as JavaScript sees it?
--- right
`document`
--- wrong
`console`
`Math`
```

## Finding an element

Before you can change something, you need to **find** it. The easiest way is to give the HTML tag an `id`, then ask for it:

```page
--- html
<h1 id="title">Ready to play?</h1>
<p id="info">Press the button to start.</p>
--- js
const title = document.getElementById("title");
console.log(title.innerText); // Ready to play?
```

`document.getElementById("title")` finds the **one** element with `id="title"`. Save it in a variable so you can use it again. In Topic 15 you'll meet `querySelector`, which can find elements in many more ways.

```quiz
--- kind
choice
--- question
Which line finds `<p id="msg">`?
--- right
`document.getElementById("msg")`
--- wrong
`document.getElementById("#msg")`
`document.find("p")`
--- why
`getElementById` takes the id without the `#`.
```

```quiz
--- kind
choice
--- question
What does `getElementById` give you if no element has that id?
--- right
`null`
--- wrong
An empty string
The whole page
```

## Changing text

`.innerText` is the text inside an element. Read it, or set it with `=`:

```page
--- html
<h1 id="title">Ready to play?</h1>
--- js
const title = document.getElementById("title");
title.innerText = "Let's go! 🚀";
```

`.innerHTML` is similar, but it treats what you give it as HTML, so tags work:

```page
--- html
<p id="msg">Hello</p>
--- js
const msg = document.getElementById("msg");
msg.innerHTML = "Hello <strong>champion</strong>!";
```

Use `innerText` for plain text. Only use `innerHTML` with text you wrote yourself: never with something a user typed, because they could sneak in HTML.

```try
--- title
Change the heading
--- steps
1. Find the element with the id `greeting`.
2. Change its text to `Welcome back!`.
--- starter

--- tests
test('The heading says "Welcome back!"', () => expect(document.getElementById("greeting").innerText).toBe("Welcome back!"));
test("You used getElementById", () => check(source().includes("getElementById"), "Find it with document.getElementById(\"greeting\")"));
--- hint
`document.getElementById("greeting").innerText = "Welcome back!";`
--- solution
const greeting = document.getElementById("greeting");
greeting.innerText = "Welcome back!";
--- html
<h1 id="greeting">Hello</h1>
```

```quiz
--- kind
fill
--- question
Fill in the gap to change the text of the element.
--- code
let title = document.getElementById("title");
title.___ = "Welcome!";
--- right
`textContent`
--- wrong
`value`
`style`
```

## Changing styles

Every element has a `.style` object. Its properties are CSS properties, written in **camelCase** (no dashes): `background-color` becomes `backgroundColor`.

```page
--- html
<p id="box">Style me!</p>
--- js
const box = document.getElementById("box");
box.style.color = "white";
box.style.backgroundColor = "purple";
box.style.padding = "12px";
box.style.fontSize = "24px";
```

```quiz
--- kind
choice
--- question
Which line makes `box` red?
--- right
`box.style.backgroundColor = "red";`
--- wrong
`box.style.background-color = "red";`
`box.color = red;`
--- why
In JavaScript, CSS names lose the dash and use camelCase.
```

```quiz
--- kind
choice
--- question
How do you write the CSS property `font-size` in JavaScript?
--- right
`fontSize`
--- wrong
`font-size`
`FontSize`
```

## Events: reacting to the user

An **event** is something that happens: a click, a key press, typing in a box. You tell an element what to do when an event happens with `addEventListener`:

```
element.addEventListener("click", () => {
  // runs every time the element is clicked
});
```

The first input is the **event name**. The second is a **function** to run, called the *event handler*. The function doesn't run now: it waits until the event happens. This is the card's example:

```page
--- html
<h1 id="title">Ready to play?</h1>
<button id="playBtn">Play</button>
--- js
const btn = document.getElementById("playBtn");
const title = document.getElementById("title");

btn.addEventListener("click", () => {
  title.innerText = "Game Started!";
  console.log("Button clicked!");
});
```

Run it, then click **Play** in the preview.

```try
--- title
Like button
--- steps
1. Find the button `likeBtn` and the paragraph `likes`.
2. Make a variable `count` with `let`, starting at `0`.
3. When the button is clicked, add 1 to `count` and set the paragraph's text to `count + " likes"`.
--- starter

--- tests
test('Clicking once shows "1 likes"', () => { document.getElementById("likeBtn").click(); expect(document.getElementById("likes").innerText).toBe("1 likes"); });
test('Clicking again shows "2 likes"', () => { document.getElementById("likeBtn").click(); expect(document.getElementById("likes").innerText).toBe("2 likes"); });
test("You used addEventListener", () => check(source().includes("addEventListener"), "Use likeBtn.addEventListener(\"click\", ...)"));
--- hint
Inside the handler: `count++;` then `likes.innerText = count + " likes";`
--- solution
const likeBtn = document.getElementById("likeBtn");
const likes = document.getElementById("likes");
let count = 0;

likeBtn.addEventListener("click", () => {
  count++;
  likes.innerText = count + " likes";
});
--- html
<button id="likeBtn">👍 Like</button>
<p id="likes">0 likes</p>
```

```quiz
--- kind
fill
--- question
Fill in the event name so the code runs on a click.
--- code
button.addEventListener("___", () => {
  console.log("Clicked!");
});
--- right
`click`
--- wrong
`onclick`
`press`
```

## Reading what someone typed

An `<input>` box has a `.value`: the text inside it right now. The `input` event fires **every time** the text changes:

```page
--- html
<input id="nameBox" placeholder="Type your name">
<p id="hello">Hello!</p>
--- js
const nameBox = document.getElementById("nameBox");
const hello = document.getElementById("hello");

nameBox.addEventListener("input", () => {
  hello.innerText = `Hello, ${nameBox.value}!`;
});
```

`.value` is always a **string**, even in a number box. Use `Number(box.value)` to turn it into a number (Topic 3).

```try
--- title
Live character counter
--- steps
1. Find the input `message` and the paragraph `counter`.
2. On every `input` event, set the counter's text to the length of the message plus `" characters"`.
--- starter

--- tests
test('Typing "hello" shows "5 characters"', () => { const box = document.getElementById("message"); box.value = "hello"; box.dispatchEvent(new Event("input")); expect(document.getElementById("counter").innerText).toBe("5 characters"); });
test('Typing "hi" shows "2 characters"', () => { const box = document.getElementById("message"); box.value = "hi"; box.dispatchEvent(new Event("input")); expect(document.getElementById("counter").innerText).toBe("2 characters"); });
test("You listened for the input event", () => check(source().includes('"input"') || source().includes("'input'"), "Use message.addEventListener(\"input\", ...)"));
--- hint
`counter.innerText = message.value.length + " characters";`
--- solution
const message = document.getElementById("message");
const counter = document.getElementById("counter");

message.addEventListener("input", () => {
  counter.innerText = message.value.length + " characters";
});
--- html
<input id="message" placeholder="Type a message">
<p id="counter">0 characters</p>
```

```quiz
--- kind
choice
--- question
Which gives the text typed into `<input id="name">`?
--- right
`document.getElementById("name").value`
--- wrong
`document.getElementById("name").textContent`
`document.getElementById("name").typed`
```

## More events

| Event | Happens when… |
| --- | --- |
| `click` | the element is clicked (or tapped) |
| `input` | the text in a box changes |
| `keydown` | a key is pressed |
| `mouseover` / `mouseout` | the mouse moves onto / off the element |
| `submit` | a form is sent |

```quiz
--- kind
choice
--- question
Which event runs every time the text in an input changes?
--- right
`input`
--- wrong
`click`
`load`
```

```quiz
--- kind
choice
--- question
Which event fires when a key is pressed?
--- right
`keydown`
--- wrong
`mouseover`
`submit`
```

## The event object

Your handler function can take one input, usually called `event` (or `e`). It holds facts about what just happened. For a key press, `event.key` is the key:

```page
--- html
<input id="box" placeholder="Press some keys">
<p id="last">Last key: none</p>
--- js
const box = document.getElementById("box");
const last = document.getElementById("last");

box.addEventListener("keydown", (event) => {
  last.innerText = "Last key: " + event.key;
});
```

`event.target` is the element the event happened on. That's handy when several buttons share one handler:

```page
--- html
<button>Red</button>
<button>Green</button>
<button>Blue</button>
<p id="choice">Pick a colour</p>
--- js
const choice = document.getElementById("choice");
const buttons = document.getElementsByTagName("button");

for (const b of buttons) {
  b.addEventListener("click", (event) => {
    choice.innerText = "You picked " + event.target.innerText;
  });
}
```

```quiz
--- kind
choice
--- question
In `addEventListener("keydown", (e) => {...})`, how do you know which key was pressed?
--- right
`e.key`
--- wrong
`e.click`
`e.value`
```

```quiz
--- kind
choice
--- question
What is `e` in the event listener above?
--- right
An object with details about what happened
--- wrong
The element's text
A number counting the events
```

## Common mistakes

**1. Calling the function too early.** `btn.addEventListener("click", go())` runs `go` straight away. Pass the function itself: `addEventListener("click", go)` or an arrow function.

**2. Wrong id.** `getElementById("Title")` won't find `id="title"`. Capitals matter, and there's no `#` here.

**3. `"onclick"` instead of `"click"`.** The event name has no `on` in front.

**4. Forgetting `.value` is a string.** `"2" + 3` is `"23"`. Use `Number(box.value)`.

**5. Reading `.value` once, outside the handler.** Read it **inside** the handler, so you get what's typed at that moment.

```quiz
--- kind
choice
--- question
Why does this run once straight away, and not on click?
--- code
button.addEventListener("click", sayHi());
--- right
`sayHi()` calls the function now. Pass `sayHi` without brackets
--- wrong
`click` should be `Click`
`addEventListener` only takes arrow functions
```

```quiz
--- kind
choice
--- question
Your script can't find an element and gives `null`. What is a likely reason?
--- right
The script runs before the element is on the page
--- wrong
The id has too many letters
`null` means it worked
```

## Recap

- The **DOM** is the page as objects. `document` is the whole page.
- Find elements with `document.getElementById("id")`.
- Change text with `.innerText`, HTML with `.innerHTML`, and looks with `.style`.
- React with `element.addEventListener("event", () => { ... })`.
- Inputs have a `.value`. The `event` object tells you what happened.

```exercise
--- title
Change the text
--- case
A chat app shows whether you're connected. The paragraph with the id `status` says you're offline: change its text to `Online`.
--- steps
1. Change the paragraph `status` to say `Online`.
--- starter

--- tests
test('The paragraph says "Online"', () => expect(document.getElementById("status").innerText).toBe("Online"));
--- hint
`document.getElementById("status").innerText = "Online";`
--- solution
document.getElementById("status").innerText = "Online";
--- html
<p id="status">Offline</p>
```

```exercise
--- title
Read the page
--- case
A game keeps the score in the heading with the id `score`. Read what it says on the page and print that text to the console.
--- steps
1. Find the heading `score` and print its text to the console.
--- starter

--- tests
test("The console prints the heading's text", () => expect(logged()).toEqual(["Score: 42"]));
--- hint
`console.log(document.getElementById("score").innerText);`
--- solution
const score = document.getElementById("score");
console.log(score.innerText);
--- html
<h2 id="score">Score: 42</h2>
```

```exercise
--- title
Paint it
--- case
A shop wants an eye-catching sale banner. Style the paragraph with the id `banner` from JavaScript: white text, a green background, and a `20px` font size.
--- steps
1. Make the paragraph `banner` have white text, a green background, and `20px` font size.
--- starter

--- tests
test("The text is white", () => expect(document.getElementById("banner").style.color).toBe("white"));
test("The background is green", () => expect(document.getElementById("banner").style.backgroundColor).toBe("green"));
test("The font size is 20px", () => expect(document.getElementById("banner").style.fontSize).toBe("20px"));
--- hint
`banner.style.backgroundColor = "green";` (camelCase, no dash)
--- solution
const banner = document.getElementById("banner");
banner.style.color = "white";
banner.style.backgroundColor = "green";
banner.style.fontSize = "20px";
--- html
<p id="banner">Sale today!</p>
```

```exercise
--- title
Fix the click
--- case
The surprise message appears straight away, before anyone clicks, because the handler is called too early instead of being handed to the button. Fix it so the message only changes when the button is clicked.
--- prompt
The message changes straight away, before anyone clicks. The handler is being called too early.
--- steps
1. Fix it so the message only changes when the button is clicked.
--- starter
const btn = document.getElementById("btn");
const msg = document.getElementById("msg");

function reveal() {
  msg.innerText = "Surprise!";
}

btn.addEventListener("click", reveal());
--- tests
test("Before clicking, the message is unchanged", () => expect(document.getElementById("msg").innerText).toBe("Click the box"));
test('After clicking, it says "Surprise!"', () => { document.getElementById("btn").click(); expect(document.getElementById("msg").innerText).toBe("Surprise!"); });
--- hint
Pass the function without brackets: `reveal`, not `reveal()`.
--- solution
const btn = document.getElementById("btn");
const msg = document.getElementById("msg");

function reveal() {
  msg.innerText = "Surprise!";
}

btn.addEventListener("click", reveal);
--- html
<button id="btn">🎁</button>
<p id="msg">Click the box</p>
```

```exercise
--- title
Colour switch
--- case
Add a night-mode button: when the button with the id `dark` is clicked, the page's background (`document.body.style.backgroundColor`) turns `black` and its text turns `white`.
--- steps
1. When the button `dark` is clicked, set the page's background (`document.body.style.backgroundColor`) to `black` and its text colour to `white`.
--- starter

--- tests
test("Before clicking, the background is not black", () => check(document.body.style.backgroundColor !== "black", "Only change the colour inside the click handler."));
test("After clicking, the page is black with white text", () => { document.getElementById("dark").click(); expect(document.body.style.backgroundColor).toBe("black"); expect(document.body.style.color).toBe("white"); });
--- hint
`document.body.style.backgroundColor = "black";` inside the click handler.
--- solution
const dark = document.getElementById("dark");
dark.addEventListener("click", () => {
  document.body.style.backgroundColor = "black";
  document.body.style.color = "white";
});
--- html
<button id="dark">🌙 Dark mode</button>
<p>Night night!</p>
```

```exercise
--- title
Plus and minus
--- case
Build a counter for a scoreboard: start with `let n = 0;`. The `plus` button adds 1 to `n`, the `minus` button takes 1 away, and after every click the span with the id `num` shows the new `n`.
--- steps
1. Make `let n = 0;`.
2. The `plus` button adds 1 to `n`; the `minus` button takes 1 away.
3. After each click, show `n` in the span `num`.
--- starter

--- tests
test("Plus, plus, plus, minus shows 2", () => { const p = document.getElementById("plus"), m = document.getElementById("minus"); p.click(); p.click(); p.click(); m.click(); expect(document.getElementById("num").innerText).toBe("2"); });
--- hint
Two listeners, one per button. Both set `num.innerText = n;`
--- solution
const num = document.getElementById("num");
let n = 0;

document.getElementById("plus").addEventListener("click", () => {
  n++;
  num.innerText = n;
});

document.getElementById("minus").addEventListener("click", () => {
  n--;
  num.innerText = n;
});
--- html
<button id="minus">−</button>
<span id="num">0</span>
<button id="plus">+</button>
```

```exercise
--- title
Mirror box
--- case
Make a mirror box: whenever someone types in the input with the id `word`, the paragraph with the id `mirror` shows what they typed, in capital letters.
--- steps
1. When someone types in the input `word`, show what they typed in capital letters in the paragraph `mirror`.
--- starter

--- tests
test('Typing "robot" shows "ROBOT"', () => { const w = document.getElementById("word"); w.value = "robot"; w.dispatchEvent(new Event("input")); expect(document.getElementById("mirror").innerText).toBe("ROBOT"); });
--- hint
Inside an `input` listener: `mirror.innerText = word.value.toUpperCase();`
--- solution
const word = document.getElementById("word");
const mirror = document.getElementById("mirror");

word.addEventListener("input", () => {
  mirror.innerText = word.value.toUpperCase();
});
--- html
<input id="word" placeholder="Type something">
<p id="mirror"></p>
```

```exercise
--- title
Add two numbers
--- case
Make a little calculator: when `addBtn` is clicked, read the numbers typed in the inputs `a` and `b`, and show their **sum** in the paragraph with the id `answer`. Careful: what you read from an input is text.
--- steps
1. When `addBtn` is clicked, read the inputs `a` and `b`.
2. Show their **sum** in the paragraph `answer`. Remember `.value` is a string!
--- starter

--- tests
test("2 and 3 gives 5, not 23", () => { document.getElementById("a").value = "2"; document.getElementById("b").value = "3"; document.getElementById("addBtn").click(); expect(document.getElementById("answer").innerText).toBe("5"); });
test("10 and 25 gives 35", () => { document.getElementById("a").value = "10"; document.getElementById("b").value = "25"; document.getElementById("addBtn").click(); expect(document.getElementById("answer").innerText).toBe("35"); });
--- hint
`Number(a.value) + Number(b.value)`
--- solution
const a = document.getElementById("a");
const b = document.getElementById("b");
const answer = document.getElementById("answer");

document.getElementById("addBtn").addEventListener("click", () => {
  answer.innerText = Number(a.value) + Number(b.value);
});
--- html
<input id="a" type="number" value="0"> +
<input id="b" type="number" value="0">
<button id="addBtn">=</button>
<p id="answer">?</p>
```

```exercise
--- title
Which key?
--- case
A typing game shows which key you pressed. Whenever a key is pressed in the input with the id `keys`, the paragraph with the id `shown` should say `"You pressed " + event.key`.
--- steps
1. When a key is pressed in the input `keys`, show `"You pressed " + event.key` in the paragraph `shown`.
--- starter

--- tests
test('Pressing "a" shows "You pressed a"', () => { document.getElementById("keys").dispatchEvent(new KeyboardEvent("keydown", { key: "a" })); expect(document.getElementById("shown").innerText).toBe("You pressed a"); });
test('Pressing Enter shows "You pressed Enter"', () => { document.getElementById("keys").dispatchEvent(new KeyboardEvent("keydown", { key: "Enter" })); expect(document.getElementById("shown").innerText).toBe("You pressed Enter"); });
--- hint
`keys.addEventListener("keydown", (event) => { ... });`
--- solution
const keys = document.getElementById("keys");
const shown = document.getElementById("shown");

keys.addEventListener("keydown", (event) => {
  shown.innerText = "You pressed " + event.key;
});
--- html
<input id="keys" placeholder="Press a key">
<p id="shown">Nothing yet</p>
```

```exercise
--- title
Challenge: guess the number
--- case
Build a guessing game. The secret number is `7`. When `guessBtn` is clicked, read the number typed in the input `guess`, and in the paragraph `hint` show `"Too low"`, `"Too high"` or `"You got it! 🎉"`.
--- steps
1. The secret number is `7`.
2. When `guessBtn` is clicked, read the number in the input `guess`.
3. In the paragraph `hint`, show `"Too low"`, `"Too high"` or `"You got it! 🎉"`.
--- starter
const secret = 7;

--- tests
test('A guess of 3 shows "Too low"', () => { document.getElementById("guess").value = "3"; document.getElementById("guessBtn").click(); expect(document.getElementById("hint").innerText).toBe("Too low"); });
test('A guess of 9 shows "Too high"', () => { document.getElementById("guess").value = "9"; document.getElementById("guessBtn").click(); expect(document.getElementById("hint").innerText).toBe("Too high"); });
test('A guess of 7 shows "You got it! 🎉"', () => { document.getElementById("guess").value = "7"; document.getElementById("guessBtn").click(); expect(document.getElementById("hint").innerText).toBe("You got it! 🎉"); });
--- hint
Inside the handler: `const n = Number(guess.value);` then `if / else if / else`.
--- solution
const secret = 7;
const guess = document.getElementById("guess");
const hint = document.getElementById("hint");

document.getElementById("guessBtn").addEventListener("click", () => {
  const n = Number(guess.value);
  if (n < secret) {
    hint.innerText = "Too low";
  } else if (n > secret) {
    hint.innerText = "Too high";
  } else {
    hint.innerText = "You got it! 🎉";
  }
});
--- html
<p>I'm thinking of a number from 1 to 10.</p>
<input id="guess" type="number" min="1" max="10">
<button id="guessBtn">Guess</button>
<p id="hint"></p>
```
