---
number: 8
title: Save the Game
tagline: Make Robo Arena remember the player's name.
after: 17
status: full
minutes: 15
---

```exercise
--- title
Hacking Task #8: Remember Me
--- case
**Robo Arena** should remember the player's name, even after the page closes!

1. When `#save` is clicked, save what's typed in `#name` in `localStorage`, with the key `"player-name"`. Then show `Hi, Kai!` (with their name) in `#hello`.
2. When the page starts, if a name is already saved, show it in `#hello` straight away.
--- steps
1. When the page starts: `const saved = localStorage.getItem("player-name");`. If `saved` is not `null`, set `#hello`'s text to `"Hi, " + saved + "!"`.
2. Add a click listener to `#save`.
3. Inside it: read `document.querySelector("#name").value`, save it with `localStorage.setItem("player-name", name)`, and show `"Hi, " + name + "!"` in `#hello`.
--- html
<h2>Robo Arena</h2>
<input id="name" placeholder="Your name">
<button id="save">Save</button>
<p id="hello">Hi, stranger!</p>
--- starter
// Your code goes here
--- tests
test("Typing Kai and clicking Save shows Hi, Kai!", () => { find("#name").value = "Kai"; find("#save").click(); expect(textOf("#hello")).toBe("Hi, Kai!"); });
test('The name is saved under "player-name"', () => expect(localStorage.getItem("player-name")).toBe("Kai"));
test("When the page starts, it shows the saved name", () => {
  localStorage.setItem("player-name", "Mia");
  find("#hello").textContent = "";
  rerun({});
  expect(textOf("#hello")).toBe("Hi, Mia!");
});
--- hint
`getItem` gives `null` when nothing is saved yet. `setItem(key, value)` saves text.
--- solution
const hello = document.querySelector("#hello");
const saved = localStorage.getItem("player-name");
if (saved !== null) {
  hello.textContent = "Hi, " + saved + "!";
}
document.querySelector("#save").addEventListener("click", () => {
  const name = document.querySelector("#name").value;
  localStorage.setItem("player-name", name);
  hello.textContent = "Hi, " + name + "!";
});
```
