---
number: 5
title: The Save File
tagline: Use objects to read and update a Robo Arena player's save data.
after: 10
status: full
minutes: 25
---

```exercise
--- title
Hacking Task #5: The Save File
--- case
Robo Arena keeps each player's progress in a **save file**: an object like `save` in the editor. The game needs functions that read it and change it. They must work for **any** save file, not just Kai's, so always use the `data` parameter, never the name `save`, inside them.

Write three functions:

- `describe(data)` prints three lines, like `Kai is level 4 with 120 coins.`, `Robot: Bolt (80 energy)` and `Moves: drill, laser`.
- `buy(data, item, price)`: if the player has enough coins, take the price away from `data.coins`, add the item to the end of `data.items`, and return `true`. If not, change nothing and return `false`.
- `learnMove(data, move)` adds a move to the robot's moves, but only if it isn't there already. It returns how many moves the robot has now.

Then, for Kai's save: buy `"turbo boots"` for `100` coins, learn the move `"shield"`, and describe the save. Your console should show:

    Kai is level 4 with 20 coins.
    Robot: Bolt (80 energy)
    Moves: drill, laser, shield
--- steps
1. In `describe`, print `data.player + " is level " + data.level + " with " + data.coins + " coins."`, then the robot line using `data.robot.name` and `data.robot.energy`, then `"Moves: " + data.robot.moves.join(", ")`.
2. In `buy`, check `if (data.coins >= price)`. Inside: `data.coins -= price;`, `data.items.push(item);`, `return true;`. After the `if`, `return false;`.
3. In `learnMove`, push the move only `if (!data.robot.moves.includes(move))`, then return `data.robot.moves.length`.
4. Call `buy(save, "turbo boots", 100);`, `learnMove(save, "shield");` and `describe(save);`.
--- starter
const save = {
  player: "Kai",
  level: 4,
  coins: 120,
  robot: { name: "Bolt", energy: 80, moves: ["drill", "laser"] },
  items: ["oil can"],
};

// Your functions go here
--- tests
const hkSave = () => ({ player: "Mia", level: 9, coins: 50, robot: { name: "Nova", energy: 35, moves: ["laser"] }, items: [] });
test("The console shows Kai's save after buying and learning", () => expect(logged().slice(0, 3)).toEqual(["Kai is level 4 with 20 coins.", "Robot: Bolt (80 energy)", "Moves: drill, laser, shield"]));
test("describe() works for any save file", () => {
  describe(hkSave());
  expect(logged().slice(-3)).toEqual(["Mia is level 9 with 50 coins.", "Robot: Nova (35 energy)", "Moves: laser"]);
});
test("buy() takes the coins, adds the item and returns true", () => {
  const d = hkSave();
  expect(buy(d, "hat", 30)).toBe(true);
  expect(d.coins).toBe(20);
  expect(d.items).toEqual(["hat"]);
});
test("buy() returns false and changes nothing when there aren't enough coins", () => {
  const d = hkSave();
  expect(buy(d, "rocket", 80)).toBe(false);
  expect(d.coins).toBe(50);
  expect(d.items).toEqual([]);
});
test("learnMove() adds new moves only once and returns the number of moves", () => {
  const d = hkSave();
  expect(learnMove(d, "drill")).toBe(2);
  expect(learnMove(d, "drill")).toBe(2);
  expect(d.robot.moves).toEqual(["laser", "drill"]);
});
--- hint
Reach inside nested objects with dots: `data.robot.moves`. `includes` tells you if an array already has something. Return `true`/`false` from `buy` instead of printing.
--- solution
const save = {
  player: "Kai",
  level: 4,
  coins: 120,
  robot: { name: "Bolt", energy: 80, moves: ["drill", "laser"] },
  items: ["oil can"],
};

function describe(data) {
  console.log(data.player + " is level " + data.level + " with " + data.coins + " coins.");
  console.log("Robot: " + data.robot.name + " (" + data.robot.energy + " energy)");
  console.log("Moves: " + data.robot.moves.join(", "));
}

function buy(data, item, price) {
  if (data.coins >= price) {
    data.coins -= price;
    data.items.push(item);
    return true;
  }
  return false;
}

function learnMove(data, move) {
  if (!data.robot.moves.includes(move)) {
    data.robot.moves.push(move);
  }
  return data.robot.moves.length;
}

buy(save, "turbo boots", 100);
learnMove(save, "shield");
describe(save);
```
