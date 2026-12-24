---
number: 2
title: Battle Rounds
tagline: Use a loop to run a whole Robo Arena battle, round after round.
after: 7
status: full
minutes: 25
---

```exercise
--- title
Hacking Task #2: Battle Rounds
--- case
The duel works, so now the studio wants real battles in **Robo Arena**. Each robot starts with some energy (`myEnergy`, `rivalEnergy`) and hits with some power (`myPower`, `rivalPower`). The starting values are already in the editor.

A battle is a series of rounds. In every round, both robots hit at the same time: the rival loses `myPower` energy, and you lose `rivalPower` energy. Energy can never go below `0`: if it would, make it `0`. After each round, print the round number and both energies, like `Round 1: You 25, Rival 24`.

The battle keeps going while **both** robots still have energy. When it stops, print one last line:

- `Both robots are out!` if both reached 0 in the same round,
- `You win after round 5!` if only the rival is out,
- `You lose after round 5!` if only you are out (with the real round number).

With the starting values, your output should end with `Round 5: You 5, Rival 0` and `You win after round 5!`. The checks will also try other energies and powers, so don't type the answers in: let the loop work them out.
--- steps
1. Use `while (myEnergy > 0 && rivalEnergy > 0)` to keep the battle going.
2. Inside the loop, add 1 to `round`, then take `myPower` away from `rivalEnergy` and `rivalPower` away from `myEnergy`.
3. If an energy is below `0`, set it to `0`.
4. Still inside the loop, print `"Round " + round + ": You " + myEnergy + ", Rival " + rivalEnergy`.
5. After the loop, use `if` / `else if` / `else` to print the last line.
--- starter
// Robo Arena: two robots trade hits until one runs out of energy.
let myEnergy = 30;
let rivalEnergy = 30;
let myPower = 6;
let rivalPower = 5;
let round = 0;
// Your code goes here
--- tests
test("With the starting values, it prints 5 rounds and then You win after round 5!", () => expect(logged()).toEqual(["Round 1: You 25, Rival 24", "Round 2: You 20, Rival 18", "Round 3: You 15, Rival 12", "Round 4: You 10, Rival 6", "Round 5: You 5, Rival 0", "You win after round 5!"]));
test("It works when you lose: energy 20, rival 40, power 4, rival power 7", () => {
  const out = rerun({ myEnergy: 20, rivalEnergy: 40, myPower: 4, rivalPower: 7 });
  expect(out).toEqual(["Round 1: You 13, Rival 36", "Round 2: You 6, Rival 32", "Round 3: You 0, Rival 28", "You lose after round 3!"]);
});
test("Both robots can be out in the same round", () => {
  const out = rerun({ myEnergy: 10, rivalEnergy: 10, myPower: 5, rivalPower: 5 });
  expect(out[out.length - 1]).toBe("Both robots are out!");
  expect(out.length).toBe(3);
});
test("Energy never goes below 0", () => {
  const out = rerun({ myEnergy: 12, rivalEnergy: 9, myPower: 10, rivalPower: 3 });
  expect(out).toEqual(["Round 1: You 9, Rival 0", "You win after round 1!"]);
});
test("You used a loop", () => check(/\b(while|for)\s*\(/.test(source()), "Use a while loop (or a for loop) for the rounds."));
--- hint
Put the whole round inside `while (myEnergy > 0 && rivalEnergy > 0) { ... }`. Fix negative energy with an `if` before you print. The last line goes **after** the loop, when you know who is out.
--- solution
// Robo Arena: two robots trade hits until one runs out of energy.
let myEnergy = 30;
let rivalEnergy = 30;
let myPower = 6;
let rivalPower = 5;
let round = 0;
while (myEnergy > 0 && rivalEnergy > 0) {
  round++;
  rivalEnergy -= myPower;
  myEnergy -= rivalPower;
  if (rivalEnergy < 0) {
    rivalEnergy = 0;
  }
  if (myEnergy < 0) {
    myEnergy = 0;
  }
  console.log("Round " + round + ": You " + myEnergy + ", Rival " + rivalEnergy);
}
if (myEnergy === 0 && rivalEnergy === 0) {
  console.log("Both robots are out!");
} else if (rivalEnergy === 0) {
  console.log("You win after round " + round + "!");
} else {
  console.log("You lose after round " + round + "!");
}
```
