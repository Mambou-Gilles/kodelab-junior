---
number: 8
title: Save the Game
tagline: Make Robo Arena remember coins and wins, even after the page closes.
after: 17
status: full
minutes: 30
---

```exercise
--- title
Hacking Task #8: Save the Game
--- case
Players are upset: every time they close Robo Arena, their coins and wins disappear! Use `localStorage` and JSON so the game remembers. The page has `#coins`, `#wins`, a `#win` button and a `#reset` button.

Write three functions and connect the buttons:

- `loadGame()` returns the game object saved under the key `"arena-save"`, or `{ coins: 0, wins: 0 }` if nothing is saved yet.
- `saveGame(data)` saves the object under `"arena-save"` as JSON.
- `show(data)` writes `data.coins` into `#coins` and `data.wins` into `#wins`.

When the page starts, load the game into a variable `game` and show it. Clicking `#win` adds 1 win and 25 coins, saves and shows. Clicking `#reset` removes `"arena-save"` from storage, sets `game` back to `{ coins: 0, wins: 0 }` and shows it.
--- steps
1. `loadGame`: read `localStorage.getItem("arena-save")`. If it's `null`, return `{ coins: 0, wins: 0 }`; otherwise return `JSON.parse(...)` of it.
2. `saveGame(data)`: `localStorage.setItem("arena-save", JSON.stringify(data));`.
3. `show(data)`: set the `textContent` of `#coins` and `#wins`.
4. `let game = loadGame(); show(game);`.
5. On `#win` click: `game.wins += 1; game.coins += 25; saveGame(game); show(game);`.
6. On `#reset` click: `localStorage.removeItem("arena-save"); game = { coins: 0, wins: 0 }; show(game);`.
--- html
<h2>Robo Arena</h2>
<p>Coins: <span id="coins">0</span> · Wins: <span id="wins">0</span></p>
<button id="win">Win a battle</button>
<button id="reset">Start over</button>
--- starter
// Robo Arena: remember the player's coins and wins.

// Your code goes here
--- tests
test("Start over, then two wins, shows 50 coins and 2 wins", () => {
  find("#reset").click();
  find("#win").click();
  find("#win").click();
  expect(textOf("#coins")).toBe("50");
  expect(textOf("#wins")).toBe("2");
});
test('The game is saved as JSON under "arena-save"', () => expect(JSON.parse(localStorage.getItem("arena-save"))).toEqual({ coins: 50, wins: 2 }));
test("loadGame() returns the saved game", () => {
  localStorage.setItem("arena-save", JSON.stringify({ coins: 7, wins: 1 }));
  expect(loadGame()).toEqual({ coins: 7, wins: 1 });
});
test("loadGame() returns { coins: 0, wins: 0 } when nothing is saved", () => {
  localStorage.removeItem("arena-save");
  expect(loadGame()).toEqual({ coins: 0, wins: 0 });
});
test("Start over removes the save and shows 0 again", () => {
  find("#win").click();
  find("#reset").click();
  expect(localStorage.getItem("arena-save")).toBe(null);
  expect(textOf("#coins")).toBe("0");
});
test("You used JSON.stringify and JSON.parse", () => check(source().includes("JSON.stringify") && source().includes("JSON.parse"), "localStorage only keeps text: save with JSON.stringify and load with JSON.parse."));
--- hint
`localStorage` only stores text, so turn the object into text with `JSON.stringify` before saving, and back into an object with `JSON.parse` when loading. `getItem` gives `null` when nothing is saved.
--- solution
// Robo Arena: remember the player's coins and wins.
function loadGame() {
  const saved = localStorage.getItem("arena-save");
  if (saved === null) {
    return { coins: 0, wins: 0 };
  }
  return JSON.parse(saved);
}

function saveGame(data) {
  localStorage.setItem("arena-save", JSON.stringify(data));
}

function show(data) {
  document.querySelector("#coins").textContent = data.coins;
  document.querySelector("#wins").textContent = data.wins;
}

let game = loadGame();
show(game);

document.querySelector("#win").addEventListener("click", () => {
  game.wins += 1;
  game.coins += 25;
  saveGame(game);
  show(game);
});

document.querySelector("#reset").addEventListener("click", () => {
  localStorage.removeItem("arena-save");
  game = { coins: 0, wins: 0 };
  show(game);
});
```
