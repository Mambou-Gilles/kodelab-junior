---
number: 5
title: The Save File
tagline: Read and change a Robo Arena save file stored in an object.
after: 10
status: full
minutes: 10
---

```exercise
--- title
Hacking Task #5: Read the Save
--- case
**Robo Arena** keeps your progress in an object called `save`. Read from it, then change it:

1. Print the player's name: `Player: Kai`.
2. Print the robot's name (it's inside `save.robot`): `Robot: Bolt`.
3. You won 50 coins! Add `50` to `save.coins`, then print `Coins: 170`.

Read the values from `save`: don't type `Kai` or `Bolt` yourself.
--- steps
1. Print `"Player: " + save.player`.
2. Print `"Robot: " + save.robot.name`.
3. Write `save.coins = save.coins + 50;`, then print `"Coins: " + save.coins`.
--- starter
const save = {
  player: "Kai",
  coins: 120,
  robot: { name: "Bolt", energy: 80 },
};
// Your code goes here
--- tests
test("The console shows Player: Kai, Robot: Bolt and Coins: 170", () => expect(logged()).toEqual(["Player: Kai", "Robot: Bolt", "Coins: 170"]));
test("save.coins is now 170", () => expect(save.coins).toBe(170));
test("You read the names from the object", () => check(source().includes("save.player") && source().includes("save.robot.name"), "Use save.player and save.robot.name."));
--- hint
Use a dot to read a value: `save.player`. For an object inside an object, use two dots: `save.robot.name`.
--- solution
const save = {
  player: "Kai",
  coins: 120,
  robot: { name: "Bolt", energy: 80 },
};
console.log("Player: " + save.player);
console.log("Robot: " + save.robot.name);
save.coins = save.coins + 50;
console.log("Coins: " + save.coins);
```
