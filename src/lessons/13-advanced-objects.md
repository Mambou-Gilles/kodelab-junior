---
number: 13
title: Advanced Objects
tagline: Methods, destructuring and object superpowers.
status: starter
---

## The big idea

Objects can hold functions too, called methods, so an object can *do* things. Destructuring unpacks values from an object into variables in one line. `Object.keys()` and `Object.values()` give you arrays of an object's keys or values.

## The card's example

```js run
const hero = {
  name: "Zappy",
  level: 10,
  attack() { return "Zap!"; }
};

const { name, level } = hero;

console.log(hero.attack());              // "Zap!"
console.log(`${name} is level ${level}`); // "Zappy is level 10"
console.log(Object.keys(hero));         // ["name", "level", "attack"]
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
test("Your console prints the same as the example", () => expect(logged()).toEqual(["Zap!", "Zappy is level 10", "[\"name\", \"level\", \"attack\"]"]));
--- hint
Compare your code with the example one line at a time. Check the spelling, capital letters, quotes, brackets and semicolons.
--- solution
const hero = {
  name: "Zappy",
  level: 10,
  attack() { return "Zap!"; }
};

const { name, level } = hero;

console.log(hero.attack());              // "Zap!"
console.log(`${name} is level ${level}`); // "Zappy is level 10"
console.log(Object.keys(hero));         // ["name", "level", "attack"]
```

## Coming in the full lesson

- The this keyword inside methods
- Object.entries() and looping over objects
- Copying and merging objects with spread
- A first look at classes
- Practice: a pet that can eat, play and sleep

[Open the playground](#playground)
