---
number: 19
title: Advanced Async & APIs
tagline: Be ready when the internet goes wrong.
status: full
minutes: 15
---

The internet doesn't always work. Good apps have a **safety net**, so they don't crash.

This sandbox has some practice addresses:

| Address | What happens |
| --- | --- |
| `https://api.example.com/broken` | fails, like having no internet |
| `https://api.game.com/score` | saves a score (send it with POST) |

## The safety net: `try` and `catch`

| Part | Job |
| --- | --- |
| `try { }` | try this code |
| `catch (err) { }` | if it breaks, do this instead |

```js run
async function load() {
  try {
    await fetch("https://api.example.com/broken");
    console.log("It worked!");
  } catch (err) {
    console.log("No internet. Try again later.");
  }
}

load();
```

```try
--- title
Friendly message
--- steps
1. Type `async function getNews() {`
2. Type `try {` then `await fetch("https://api.example.com/broken");` then `}`
3. Type `catch (err) {` then `console.log("News is not ready");` then `}`
4. Close the function with `}`, then call it: `getNews();`
--- starter

--- tests
test('The console shows "News is not ready"', async () => { await new Promise((r) => setTimeout(r, 900)); expect(logged()).toEqual(["News is not ready"]); });
--- hint
Look at the example in Learn: it has the same shape.
--- solution
async function getNews() {
  try {
    await fetch("https://api.example.com/broken");
  } catch (err) {
    console.log("News is not ready");
  }
}

getNews();
```

```quiz
--- kind
output
--- question
What does this show?
--- code
try {
  JSON.parse("oops");
  console.log("OK");
} catch (e) {
  console.log("Something went wrong");
}
--- right
`Something went wrong`
--- wrong
`OK`
`OK` then `Something went wrong`
```

## Sending data: POST

So far we **asked** for data. To **send** data, like a score, use `method: "POST"`:

```js run
async function saveScore(playerScore) {
  try {
    await fetch("https://api.game.com/score", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ score: playerScore })
    });
    console.log("Score saved!");
  } catch (err) {
    console.log("Save failed");
  }
}

saveScore(100);
```

| Option | Job |
| --- | --- |
| `method: "POST"` | "I'm sending something" |
| `body: JSON.stringify(...)` | the data, packed as JSON |

```quiz
--- kind
choice
--- question
Which kind of request sends data, like a new high score?
--- right
POST
--- wrong
GET
STOP
```

```quiz
--- kind
choice
--- question
Where does the data go in a POST?
--- right
In the `body`
--- wrong
In the `<title>`
In a comment
```

## What you learned

- `try { } catch (err) { }` is a safety net.
- If the code in `try` breaks, `catch` runs instead.
- `method: "POST"` sends data to a server.

```exercise
--- title
Bad data
--- case
Broken data! Try `JSON.parse("oops");`, and if it goes wrong, show `"Bad data"` instead of crashing.
--- steps
1. Type `try {` then `JSON.parse("oops");` then `}`
2. Type `catch (err) {` then show `"Bad data"`, then `}`
--- starter

--- tests
test('The console shows "Bad data"', () => expect(logged()).toEqual(["Bad data"]));
--- hint
`catch (err) { console.log("Bad data"); }`
--- solution
try {
  JSON.parse("oops");
} catch (err) {
  console.log("Bad data");
}
```

```exercise
--- title
Offline
--- case
No internet? In an `async` function, try to fetch `https://api.example.com/broken`. If it fails, show `"Offline"`. Call the function.
--- steps
1. In an `async` function, fetch `https://api.example.com/broken` inside `try`.
2. In `catch`, show `"Offline"`. Call the function.
--- starter

--- tests
test("The console shows Offline", async () => { await new Promise((r) => setTimeout(r, 900)); expect(logged()).toEqual(["Offline"]); });
--- hint
Copy the shape of Friendly message.
--- solution
async function load() {
  try {
    await fetch("https://api.example.com/broken");
  } catch (err) {
    console.log("Offline");
  }
}
load();
```

```exercise
--- title
It worked
--- case
In an `async` function, try to fetch `https://api.example.com/player` and then show `"It worked!"`. If it fails, `catch` it and show `"Failed"`. Call it.
--- steps
1. In an `async` function, fetch `https://api.example.com/player` inside `try`, then show `"It worked!"`.
2. In `catch`, show `"Failed"`. Call the function.
--- starter

--- tests
test("The console shows It worked!", async () => { await new Promise((r) => setTimeout(r, 900)); expect(logged()).toEqual(["It worked!"]); });
test("You used try and catch", () => check(source().includes("try") && source().includes("catch"), "Use try { } catch (err) { }"));
--- hint
This address works, so `catch` doesn't run.
--- solution
async function load() {
  try {
    await fetch("https://api.example.com/player");
    console.log("It worked!");
  } catch (err) {
    console.log("Failed");
  }
}
load();
```

```exercise
--- title
Fix the crash
--- case
This code crashes when the internet is down. Add a safety net so it shows `"Oops"` instead.
--- steps
1. This code crashes. Put the `fetch` line inside `try { }`, and add `catch (err) { console.log("Oops"); }`.
--- starter
async function load() {
  await fetch("https://api.example.com/broken");
}
load();
--- tests
test("The console shows Oops", async () => { await new Promise((r) => setTimeout(r, 900)); expect(logged()).toEqual(["Oops"]); });
--- hint
`try { await fetch(...); } catch (err) { console.log("Oops"); }`
--- solution
async function load() {
  try {
    await fetch("https://api.example.com/broken");
  } catch (err) {
    console.log("Oops");
  }
}
load();
```

```exercise
--- title
Save a score
--- case
Save a new high score! Use the `saveScore` example from the lesson, but call `saveScore(250)` instead of `100`.
--- steps
1. Copy the `saveScore` example from the lesson.
2. Call it with `250` instead of `100`.
--- starter

--- tests
test('The console shows "Score saved!"', async () => { await new Promise((r) => setTimeout(r, 900)); expect(logged()).toEqual(["Score saved!"]); });
test("You saved 250", () => check(source().includes("saveScore(250)"), "Call saveScore(250)"));
--- hint
The last line is `saveScore(250);`
--- solution
async function saveScore(playerScore) {
  try {
    await fetch("https://api.game.com/score", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ score: playerScore })
    });
    console.log("Score saved!");
  } catch (err) {
    console.log("Save failed");
  }
}

saveScore(250);
```

```exercise
--- title
Challenge: error on the page
--- case
When `#go` is clicked, try to fetch `https://api.example.com/broken`. If it fails, tell the player `"Try again later"` in `#msg`.
--- steps
1. When `#go` is clicked, fetch `https://api.example.com/broken` inside `try`.
2. In `catch`, show `"Try again later"` in `#msg`.
--- starter

--- tests
test('Clicking shows "Try again later"', async () => { document.getElementById("go").click(); await new Promise((r) => setTimeout(r, 900)); expect(document.getElementById("msg").innerText).toBe("Try again later"); });
--- hint
Use `addEventListener("click", async () => { try { ... } catch (err) { ... } })`.
--- solution
document.getElementById("go").addEventListener("click", async () => {
  try {
    await fetch("https://api.example.com/broken");
  } catch (err) {
    document.getElementById("msg").innerText = "Try again later";
  }
});
--- html
<button id="go">Load news</button>
<p id="msg"></p>
```
