---
number: 14
title: The DOM & Events
tagline: Connecting JavaScript to buttons and text on a page.
status: starter
---

## The big idea

The DOM is how JavaScript sees a web page: every heading, button and paragraph becomes an object it can find and change. Events let your code react when something happens, like a click.

This example has a real page. Press **Run example**, then click the button in the preview.

## The card's example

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

Press **Run example** to see what it prints. Now it's your turn: type it yourself below.

```try
--- title
Type it yourself
--- steps
1. Read the example above line by line.
2. Type the same code into the editor below. Try not to copy and paste: typing it yourself is what makes it stick.
3. Press **Run** to load your page and try it, then **Check**.
--- starter
// Type the example here

--- tests
test("Clicking Play changes the heading to \"Game Started!\"", () => { document.getElementById("playBtn").click(); expect(document.getElementById("title").innerText).toBe("Game Started!"); });
test("Clicking prints \"Button clicked!\"", () => expect(logged()).toContain("Button clicked!"));
--- hint
Compare your code with the example one line at a time. Check the spelling, capital letters, quotes, brackets and semicolons.
--- solution
const btn = document.getElementById("playBtn");
const title = document.getElementById("title");

btn.addEventListener("click", () => {
  title.innerText = "Game Started!";
  console.log("Button clicked!");
});
--- html
<h1 id="title">Ready to play?</h1>
<button id="playBtn">Play</button>
```

## Coming in the full lesson

- How HTML becomes a tree of objects
- innerText vs innerHTML, and changing styles
- Other events: input, keydown, mouseover and submit
- The event object: knowing what was clicked
- Practice: a colour-changing button and a live character counter

[Open the playground](#playground)
