---
number: 19
title: Advanced Async & APIs
tagline: Handling errors, sending data and speeding up.
status: starter
---

## The big idea

Internet requests can fail, so `try` / `catch` lets you handle an error without crashing. A POST request sends data to a server, such as a new score. `Promise.all()` runs several requests at the same time, so your app loads faster.

The card defines `saveScore` but never calls it, so a call has been added on the last line.

## The card's example

```js run
async function saveScore(playerScore) {
  try {
    await fetch("https://api.game.com/score", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ score: playerScore })
    });
    console.log("Score saved!"); // "Score saved!"
  } catch (err) {
    console.log("Save failed");  // "Save failed"
  }
}

saveScore(100);
```

Press **Run example** to see what it prints. Now it's your turn: type it yourself below.

```try
--- title
Type it yourself
--- steps
1. Read the example above line by line.
2. Type the same code into the editor below. Try not to copy and paste: typing it yourself is what makes it stick.
3. Press **Run** to see your output, then **Check** to confirm it matches.
--- starter
// Type the example here

--- tests
test("saveScore(100) prints \"Score saved!\" (this check waits a moment)", async () => { await new Promise((r) => setTimeout(r, 1200)); expect(logged()).toContain("Score saved!"); });
--- hint
Compare your code with the example one line at a time. Check the spelling, capital letters, quotes, brackets and semicolons.
--- solution
async function saveScore(playerScore) {
  try {
    await fetch("https://api.game.com/score", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ score: playerScore })
    });
    console.log("Score saved!"); // "Score saved!"
  } catch (err) {
    console.log("Save failed");  // "Save failed"
  }
}

saveScore(100);
```

## Coming in the full lesson

- Checking res.ok, because fetch doesn't fail on a 404
- Loading spinners and error messages on the page
- Promise.all() with a real example
- finally, and cleaning up after a request
- Practice: load a player profile and their scores together

[Open the playground](#playground)
