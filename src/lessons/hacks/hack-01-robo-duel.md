---
number: 1
title: Robo Duel
tagline: Use if/else to decide who wins a robot duel in our game, Robo Arena.
after: 6
status: full
minutes: 20
---

```exercise
--- title
Hacking Task #1: Robo Duel
--- case
You've just joined a small games studio, and your first job is **Robo Arena**, a brand-new robot battle game. In each duel, your robot and a rival robot both pick one move at random: `"drill"`, `"shield"` or `"laser"`. The code in the editor already makes those random picks and stores them in `myMove` and `rivalMove`.

The rules:

- **Drill** breaks **shield**.
- **Shield** blocks **laser**.
- **Laser** melts **drill**.
- The same move on both sides is a draw.

Using what you learned about conditions, print three lines: what you chose, what the rival chose, and the result: `"You win!"`, `"You lose!"` or `"It's a draw!"`. For example:

    You chose laser.
    Rival chose drill.
    You win!

Press Execute a few times: the moves change every time, and your code has to be right for all nine matchups.
--- steps
1. Under the comment, print `"You chose " + myMove + "."` and `"Rival chose " + rivalMove + "."`.
2. If `myMove === rivalMove`, set `result` to `"It's a draw!"`.
3. Else if it's one of your three winning matchups, set `result` to `"You win!"`. Join the three with `||`, and each matchup with `&&`: `(myMove === "drill" && rivalMove === "shield")`.
4. Else set `result` to `"You lose!"`.
5. Print `result`.
--- starter
// Robo Arena: each robot picks a move at random.
let myRoll = Math.floor(Math.random() * 3) + 1;
let myMove;
if (myRoll === 1) {
  myMove = "drill";
} else if (myRoll === 2) {
  myMove = "shield";
} else {
  myMove = "laser";
}

let rivalRoll = Math.floor(Math.random() * 3) + 1;
let rivalMove;
if (rivalRoll === 1) {
  rivalMove = "drill";
} else if (rivalRoll === 2) {
  rivalMove = "shield";
} else {
  rivalMove = "laser";
}

let result;
// Your code goes here: print both moves, then work out the result.
--- tests
const hkRoll = { drill: 0.1, shield: 0.5, laser: 0.9 };
const hkDuel = (a, b) => rerun({}, { random: [hkRoll[a], hkRoll[b]] });
test("It prints both moves first, like: You chose drill. / Rival chose laser.", () => {
  expect(hkDuel("drill", "laser").slice(0, 2)).toEqual(["You chose drill.", "Rival chose laser."]);
  expect(hkDuel("shield", "drill").slice(0, 2)).toEqual(["You chose shield.", "Rival chose drill."]);
});
test("The same move on both sides is a draw", () => {
  for (const m of ["drill", "shield", "laser"]) check(hkDuel(m, m)[2] === "It's a draw!", m + " against " + m + " should print \"It's a draw!\" as the third line.");
});
test("You win with drill vs shield, shield vs laser, and laser vs drill", () => {
  for (const [a, b] of [["drill", "shield"], ["shield", "laser"], ["laser", "drill"]]) check(hkDuel(a, b)[2] === "You win!", a + " against " + b + " should print \"You win!\".");
});
test("You lose the other three matchups", () => {
  for (const [a, b] of [["shield", "drill"], ["laser", "shield"], ["drill", "laser"]]) check(hkDuel(a, b)[2] === "You lose!", a + " against " + b + " should print \"You lose!\".");
});
test("It prints exactly three lines", () => expect(hkDuel("laser", "laser").length).toBe(3));
--- hint
First deal with the draw (`myMove === rivalMove`). Then write the three winning matchups in one `else if`, joined with `||`. Anything left over is a loss.
--- solution
// Robo Arena: each robot picks a move at random.
let myRoll = Math.floor(Math.random() * 3) + 1;
let myMove;
if (myRoll === 1) {
  myMove = "drill";
} else if (myRoll === 2) {
  myMove = "shield";
} else {
  myMove = "laser";
}

let rivalRoll = Math.floor(Math.random() * 3) + 1;
let rivalMove;
if (rivalRoll === 1) {
  rivalMove = "drill";
} else if (rivalRoll === 2) {
  rivalMove = "shield";
} else {
  rivalMove = "laser";
}

let result;
console.log("You chose " + myMove + ".");
console.log("Rival chose " + rivalMove + ".");
if (myMove === rivalMove) {
  result = "It's a draw!";
} else if ((myMove === "drill" && rivalMove === "shield") || (myMove === "shield" && rivalMove === "laser") || (myMove === "laser" && rivalMove === "drill")) {
  result = "You win!";
} else {
  result = "You lose!";
}
console.log(result);
```
