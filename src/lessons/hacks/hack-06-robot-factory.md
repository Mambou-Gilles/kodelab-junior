---
number: 6
title: Robot Factory
tagline: Build robots with a class, make them battle, and list who's still standing.
after: 13
status: full
minutes: 30
---

```exercise
--- title
Hacking Task #6: Robot Factory
--- case
Robo Arena now has dozens of robots, so the team wants a **robot factory**: a `Robot` class that makes robot objects with their own methods. Each robot has a `name`, a `power` and some `energy`.

Write the class `Robot`:

- `constructor(name, power, energy)` stores the three values on the robot.
- `hit(other)` lowers the other robot's `energy` by this robot's `power`, but never below `0`.
- `isOut()` returns `true` when the robot's energy is `0`.
- `status()` returns a string like `"Bolt: 80 energy"` (use a template literal).

Then write two functions:

- `battle(a, b)`: the robots take turns hitting, `a` first, then `b` (only if `b` isn't out yet), until one of them is out. It returns the **name** of the winner.
- `survivors(robots)` takes an array of robots and returns an array with the **names** of the ones that aren't out. Use `.filter()` and `.map()`.

Finally, make Bolt (power `9`, energy `40`) and Nova (power `7`, energy `50`), print `` `${winner} wins!` `` for their battle, then print both statuses:

    Bolt wins!
    Bolt: 5 energy
    Nova: 0 energy
--- steps
1. In the constructor, set `this.name`, `this.power` and `this.energy`.
2. In `hit(other)`, do `other.energy -= this.power;`, then set it to `0` if it went below.
3. `isOut()` returns `this.energy === 0`; `status()` returns `` `${this.name}: ${this.energy} energy` ``.
4. In `battle`, loop `while (!a.isOut() && !b.isOut())`: `a.hit(b)`, then `if (!b.isOut()) b.hit(a)`. After the loop, return `a.isOut() ? b.name : a.name`.
5. `survivors(robots)` returns `robots.filter((r) => !r.isOut()).map((r) => r.name)`.
6. Make the two robots with `new Robot(...)`, print the winner and both statuses.
--- starter
// Robo Arena: the robot factory.
class Robot {
  // constructor, hit, isOut and status go here
}

// battle and survivors go here
--- tests
test("new Robot() stores the name, power and energy", () => {
  const r = new Robot("Tik", 3, 12);
  expect([r.name, r.power, r.energy]).toEqual(["Tik", 3, 12]);
});
test("hit() lowers the other robot's energy, but never below 0", () => {
  const a = new Robot("A", 4, 10), b = new Robot("B", 6, 9);
  a.hit(b);
  expect(b.energy).toBe(5);
  b.hit(a); b.hit(a);
  expect(a.energy).toBe(0);
});
test("isOut() and status() work", () => {
  const r = new Robot("Zip", 2, 0);
  expect(r.isOut()).toBe(true);
  expect(new Robot("Zop", 2, 7).isOut()).toBe(false);
  expect(new Robot("Zop", 2, 7).status()).toBe("Zop: 7 energy");
});
test("battle() takes turns, first robot first, and returns the winner's name", () => {
  expect(battle(new Robot("X", 5, 10), new Robot("Y", 4, 30))).toBe("Y");
  expect(battle(new Robot("P", 10, 10), new Robot("Q", 10, 10))).toBe("P");
});
test("survivors() returns the names of robots that aren't out, using filter and map", () => {
  expect(survivors([new Robot("A", 1, 5), new Robot("B", 1, 0), new Robot("C", 1, 2)])).toEqual(["A", "C"]);
  check(source().includes(".filter(") && source().includes(".map("), "Use .filter() and .map() in survivors.");
});
test("The console shows the battle result and both statuses", () => expect(logged().slice(0, 3)).toEqual(["Bolt wins!", "Bolt: 5 energy", "Nova: 0 energy"]));
--- hint
Inside the class, `this` is the robot itself and `other` is the robot being hit. In `battle`, keep looping while neither robot is out, and check `b` isn't out before it hits back.
--- solution
// Robo Arena: the robot factory.
class Robot {
  constructor(name, power, energy) {
    this.name = name;
    this.power = power;
    this.energy = energy;
  }
  hit(other) {
    other.energy -= this.power;
    if (other.energy < 0) {
      other.energy = 0;
    }
  }
  isOut() {
    return this.energy === 0;
  }
  status() {
    return `${this.name}: ${this.energy} energy`;
  }
}

function battle(a, b) {
  while (!a.isOut() && !b.isOut()) {
    a.hit(b);
    if (!b.isOut()) {
      b.hit(a);
    }
  }
  return a.isOut() ? b.name : a.name;
}

function survivors(robots) {
  return robots.filter((r) => !r.isOut()).map((r) => r.name);
}

const bolt = new Robot("Bolt", 9, 40);
const nova = new Robot("Nova", 7, 50);
const winner = battle(bolt, nova);
console.log(`${winner} wins!`);
console.log(bolt.status());
console.log(nova.status());
```
