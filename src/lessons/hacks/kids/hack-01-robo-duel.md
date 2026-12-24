---
number: 1
title: Robo Duel
tagline: Use if/else to decide who wins a robot duel in our game, Robo Arena.
after: 6
status: full
minutes: 10
---

```exercise
--- title
Hacking Task #1: Power Check
--- case
You're helping to make **Robo Arena**, a robot battle game! Two robots meet. The one with more power wins.

Your robot's power is in `myPower`. The rival's power is in `rivalPower`. Print **one** line:

| If... | Print |
|---|---|
| `myPower` is bigger | `You win!` |
| `myPower` is smaller | `You lose!` |
| they are the same | `It's a draw!` |

The checks will try other powers too, so use the variables. Don't just print one answer!
--- steps
1. Write `if (myPower > rivalPower) {` and print `"You win!"` inside.
2. Add `} else if (myPower < rivalPower) {` and print `"You lose!"`.
3. Add `} else {` and print `"It's a draw!"`. Close it with `}`.
--- starter
let myPower = 8;
let rivalPower = 5;
// Your code goes here
--- tests
test("With 8 against 5, it prints You win!", () => expect(logged()).toEqual(["You win!"]));
test("With 3 against 9, it prints You lose!", () => expect(rerun({ myPower: 3, rivalPower: 9 })).toEqual(["You lose!"]));
test("With 6 against 6, it prints It's a draw!", () => expect(rerun({ myPower: 6, rivalPower: 6 })).toEqual(["It's a draw!"]));
test("You used if and else", () => check(source().includes("if") && source().includes("else"), "Use if, else if and else."));
--- hint
Three choices means `if`, `else if` and `else`. Compare with `>` and `<`.
--- solution
let myPower = 8;
let rivalPower = 5;
if (myPower > rivalPower) {
  console.log("You win!");
} else if (myPower < rivalPower) {
  console.log("You lose!");
} else {
  console.log("It's a draw!");
}
```
