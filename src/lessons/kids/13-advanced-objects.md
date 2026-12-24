---
number: 13
title: Advanced Objects
tagline: Objects that can do things!
status: full
minutes: 15
---

Objects can hold **actions** too. An action inside an object is called a **method**.

## Methods

```js run
const hero = {
  name: "Zappy",
  attack() {
    return "Zap!";
  }
};
console.log(hero.attack());
```

Call a method with a dot **and** brackets: `hero.attack()`.

```try
--- title
Robot hello
--- steps
1. Make `robot` with a method `greet()` that returns `"Beep!"`.
2. Show `robot.greet()`.
--- starter

--- tests
test("The console shows Beep!", () => expect(logged()).toEqual(["Beep!"]));
--- hint
`const robot = { greet() { return "Beep!"; } };`
--- solution
const robot = {
  greet() {
    return "Beep!";
  }
};
console.log(robot.greet());
```

```quiz
--- kind
output
--- question
What does this show?
--- code
let robot = {
  beep() {
    return "Beep!";
  },
};
console.log(robot.beep());
--- right
`Beep!`
--- wrong
`beep`
`robot`
```

## `this`: me!

Inside a method, `this` means "**this object**". So `this.name` is the object's own name.

```try
--- title
Say my name
--- steps
1. Make `pet` with `name: "Luna"`.
2. Add a method `hello()` that returns `"Hi, I'm " + this.name`.
3. Show `pet.hello()`.
--- starter

--- tests
test("The console shows Hi, I'm Luna", () => expect(logged()).toEqual(["Hi, I'm Luna"]));
test("You used this.name", () => check(source().includes("this.name"), "Use this.name inside the method."));
--- hint
`hello() { return "Hi, I'm " + this.name; }`
--- solution
const pet = {
  name: "Luna",
  hello() {
    return "Hi, I'm " + this.name;
  }
};
console.log(pet.hello());
```

```quiz
--- kind
output
--- question
What does this show?
--- code
let pet = {
  name: "Bo",
  hi() {
    return "I'm " + this.name;
  },
};
console.log(pet.hi());
--- right
`I'm Bo`
--- wrong
`I'm this.name`
`I'm pet`
```

## Unpack in one line

**Destructuring** pulls facts out into boxes:

```js run
const hero = { name: "Zappy", level: 10 };
const { name, level } = hero;
console.log(name);
console.log(level);
```

```quiz
--- kind
output
--- question
What does this show?
--- code
let toy = { kind: "ball", colour: "red" };
let { colour } = toy;
console.log(colour);
--- right
`red`
--- wrong
`ball`
`colour`
```

```quiz
--- kind
choice
--- question
What does `let { name } = player;` do?
--- right
Makes a box `name` with the value of `player.name`
--- wrong
Deletes `player.name`
Makes a new player
```

## List the labels

`Object.keys(hero)` gives a list of all the labels.

```js run
const hero = { name: "Zappy", level: 10 };
console.log(Object.keys(hero));
```

```quiz
--- kind
output
--- question
What does this show?
--- code
let pet = { name: "Bo", age: 2 };
console.log(Object.keys(pet));
--- right
`["name", "age"]`
--- wrong
`["Bo", 2]`
`2`
```

## What you learned

- A method is an action: `attack() { ... }`.
- Call it with brackets: `hero.attack()`.
- `this` means "this object".
- `const { name } = hero;` unpacks a fact.

```exercise
--- title
Lion roar
--- case
Make a lion that roars! Make `lion` with a method `roar()` that gives back `"Roar!"`, and show `lion.roar()`.
--- steps
1. Make `lion` with a method `roar()` that returns `"Roar!"`.
2. Show `lion.roar()`.
--- starter

--- tests
test("The console shows Roar!", () => expect(logged()).toEqual(["Roar!"]));
--- hint
`roar() { return "Roar!"; }`
--- solution
const lion = {
  roar() {
    return "Roar!";
  }
};
console.log(lion.roar());
```

```exercise
--- title
Fix the brackets
--- case
The hero should attack, but the console shows the method instead of running it. Fix it so it shows `Zap!`.
--- steps
1. Add `()` so the method runs and shows `Zap!`.
--- starter
const hero = {
  attack() {
    return "Zap!";
  }
};
console.log(hero.attack);
--- tests
test("The console shows Zap!", () => expect(logged()).toEqual(["Zap!"]));
--- hint
`hero.attack()`
--- solution
const hero = {
  attack() {
    return "Zap!";
  }
};
console.log(hero.attack());
```

```exercise
--- title
Who am I?
--- case
A cat that knows its name! Make `cat` with `name` `"Tom"` and a method `me()` that gives back `this.name`. Show `cat.me()`.
--- steps
1. Make `cat` with `name: "Tom"` and a method `me()` that returns `this.name`.
2. Show `cat.me()`.
--- starter

--- tests
test("The console shows Tom", () => expect(logged()).toEqual(["Tom"]));
test("You used this", () => check(source().includes("this.name"), "Return this.name"));
--- hint
`me() { return this.name; }`
--- solution
const cat = {
  name: "Tom",
  me() {
    return this.name;
  }
};
console.log(cat.me());
```

```exercise
--- title
Unpack
--- case
Unpack a book! Make `book` with `title` `"Holes"` and `pages` `233`, unpack `title` in one line, and show `title`.
--- steps
1. Make `book` with `title: "Holes"` and `pages: 233`.
2. Type `const { title } = book;`
3. Show `title`.
--- starter

--- tests
test("The console shows Holes", () => expect(logged()).toEqual(["Holes"]));
test("You used destructuring", () => check(/const\s*\{/.test(source()), "Write const { title } = book;"));
--- hint
`console.log(title);`
--- solution
const book = { title: "Holes", pages: 233 };
const { title } = book;
console.log(title);
```

```exercise
--- title
Count the labels
--- case
All about you! Make `me` with `name`, `age` and `city` (any values you like), and show how many labels it has.
--- steps
1. Make `me` with `name`, `age` and `city` (any values).
2. Show `Object.keys(me).length`.
--- starter

--- tests
test("The console shows 3", () => expect(logged()).toEqual(["3"]));
--- hint
`console.log(Object.keys(me).length);`
--- solution
const me = { name: "Sam", age: 11, city: "Lagos" };
console.log(Object.keys(me).length);
```

```exercise
--- title
Challenge: level up
--- case
Level up! Make `hero` with `level` `1` and a method `levelUp()` that adds 1 to `this.level`. Level up two times, then show `hero.level`.
--- steps
1. Make `hero` with `level: 1` and a method `levelUp()` that does `this.level++;`
2. Call `hero.levelUp()` two times.
3. Show `hero.level`.
--- starter

--- tests
test("The console shows 3", () => expect(logged()).toEqual(["3"]));
test("You used this.level", () => check(source().includes("this.level"), "Inside levelUp, use this.level++"));
--- hint
`levelUp() { this.level++; }`
--- solution
const hero = {
  level: 1,
  levelUp() {
    this.level++;
  }
};
hero.levelUp();
hero.levelUp();
console.log(hero.level);
```
