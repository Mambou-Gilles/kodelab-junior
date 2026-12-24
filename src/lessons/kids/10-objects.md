---
number: 10
title: Objects
tagline: Facts about one thing, with labels.
status: full
minutes: 15
---

An **object** keeps facts about **one** thing together. Every fact has a **label**.

## Make an object

Use curly braces `{ }`. Each fact is `label: value`, with commas between.

```js run
const cat = {
  name: "Whiskers",
  age: 3,
  likesMilk: true
};
console.log(cat);
```

| Label | Value |
| --- | --- |
| `name` | `"Whiskers"` |
| `age` | `3` |
| `likesMilk` | `true` |

```quiz
--- kind
choice
--- question
Which line makes an object?
--- right
`let dog = { name: "Rex", age: 2 };`
--- wrong
`let dog = [ name, Rex ];`
`let dog = "name: Rex";`
```

```quiz
--- kind
choice
--- question
What are `name` and `age` in that object?
--- right
Labels (keys) for the facts
--- wrong
Lists
Loops
```

## Read a fact

Use a **dot**: `cat.name`.

```js run
const cat = { name: "Whiskers", age: 3 };
console.log(cat.name);
console.log(cat.age);
```

```try
--- title
Describe a dog
--- steps
1. Type `const dog = { name: "Rex", age: 5 };`
2. Show `dog.name`.
--- starter

--- tests
test("The console shows Rex", () => expect(logged()).toEqual(["Rex"]));
test("dog has a name and age", () => expect(dog).toEqual({ name: "Rex", age: 5 }));
--- hint
`console.log(dog.name);`
--- solution
const dog = { name: "Rex", age: 5 };
console.log(dog.name);
```

```quiz
--- kind
output
--- question
What does this show?
--- code
let cat = { name: "Tom", age: 4 };
console.log(cat.name);
--- right
`Tom`
--- wrong
`name`
`4`
```

## Change or add a fact

Use `=`. A new label gets **added**.

```js run
const cat = { name: "Whiskers", age: 3 };
cat.age = 4;
cat.color = "orange";
console.log(cat);
```

```try
--- title
Level up
--- steps
1. Type `const hero = { name: "Zara", level: 1 };`
2. Type `hero.level = 2;`
3. Show `hero.level`.
--- starter

--- tests
test("The console shows 2", () => expect(logged()).toEqual(["2"]));
--- hint
`console.log(hero.level);`
--- solution
const hero = { name: "Zara", level: 1 };
hero.level = 2;
console.log(hero.level);
```

```quiz
--- kind
output
--- question
What does this show?
--- code
let car = { colour: "red" };
car.colour = "blue";
console.log(car.colour);
--- right
`blue`
--- wrong
`red`
`colour`
```

## A list of objects

You can put objects in an array!

```try
--- title
Two players
--- steps
1. Type `const players = [{ name: "Ana" }, { name: "Ben" }];`
2. Loop: `for (const p of players) {`
3. Inside, show `p.name`. Close with `}`.
--- starter

--- tests
test("The console shows Ana, then Ben", () => expect(logged()).toEqual(["Ana", "Ben"]));
--- hint
`console.log(p.name);`
--- solution
const players = [{ name: "Ana" }, { name: "Ben" }];
for (const p of players) {
  console.log(p.name);
}
```

```quiz
--- kind
output
--- question
What does this show?
--- code
let kids = [{ name: "Ana" }, { name: "Ben" }];
console.log(kids[1].name);
--- right
`Ben`
--- wrong
`Ana`
`name`
```

## What you learned

- An object holds facts with labels: `{ name: "Rex" }`.
- Read with a dot: `dog.name`.
- Change or add with `=`.

```exercise
--- title
My pet
--- case
A fish card for the pet shop: make `pet` with `name` `"Bubbles"` and `type` `"fish"`, then show `pet.type`.
--- steps
1. Make `pet` with `name` `"Bubbles"` and `type` `"fish"`.
2. Show `pet.type`.
--- starter

--- tests
test("The console shows fish", () => expect(logged()).toEqual(["fish"]));
test("pet has a name and type", () => expect(pet).toEqual({ name: "Bubbles", type: "fish" }));
--- hint
`const pet = { name: "Bubbles", type: "fish" };`
--- solution
const pet = { name: "Bubbles", type: "fish" };
console.log(pet.type);
```

```exercise
--- title
Read the name
--- case
Meet your friend: make `friend` with `name` `"Amara"` and `age` `11`, then show her name.
--- steps
1. Make `friend` with `name` `"Amara"` and `age` `11`.
2. Show `friend.name`.
--- starter

--- tests
test("The console shows Amara", () => expect(logged()).toEqual(["Amara"]));
--- hint
`console.log(friend.name);`
--- solution
const friend = { name: "Amara", age: 11 };
console.log(friend.name);
```

```exercise
--- title
Birthday
--- case
Happy birthday! Make `friend` with `name` `"Amara"` and `age` `11`, change her age to `12`, and show `friend.age`.
--- steps
1. Make `friend` with `name` `"Amara"` and `age` `11`.
2. Change `friend.age` to `12`.
3. Show `friend.age`.
--- starter

--- tests
test("The console shows 12", () => expect(logged()).toEqual(["12"]));
test("friend.age is 12", () => expect(friend.age).toBe(12));
--- hint
`friend.age = 12;`
--- solution
const friend = { name: "Amara", age: 11 };
friend.age = 12;
console.log(friend.age);
```

```exercise
--- title
Add a colour
--- case
A car gets a paint job. Make `car` with `brand` `"Toyota"`, then add a `colour`: `"red"`. Show `car.colour`.
--- steps
1. Make `car` with `brand` `"Toyota"`.
2. Add `colour`: `car.colour = "red";`
3. Show `car.colour`.
--- starter

--- tests
test("The console shows red", () => expect(logged()).toEqual(["red"]));
--- hint
`console.log(car.colour);`
--- solution
const car = { brand: "Toyota" };
car.colour = "red";
console.log(car.colour);
```

```exercise
--- title
Fix the object
--- case
This object is written wrong: inside an object, labels and values are joined with `:`, not `=`. Fix it so it works.
--- steps
1. Change the `=` to `:` so it works.
--- starter
const person = { name = "Kofi" };
console.log(person.name);
--- tests
test("The console shows Kofi", () => expect(logged()).toEqual(["Kofi"]));
--- hint
`{ name: "Kofi" }`
--- solution
const person = { name: "Kofi" };
console.log(person.name);
```

```exercise
--- title
Challenge: class list
--- case
A class list! Make `students` with `{ name: "Thabo", grade: 7 }` and `{ name: "Lina", grade: 8 }`. Loop over them and show lines like `Thabo is in grade 7`.
--- steps
1. Make `students` with `{ name: "Thabo", grade: 7 }` and `{ name: "Lina", grade: 8 }`.
2. Loop over them and show `s.name + " is in grade " + s.grade`.
--- starter

--- tests
test("The console shows a line for each student", () => expect(logged()).toEqual(["Thabo is in grade 7", "Lina is in grade 8"]));
--- hint
`for (const s of students) { ... }`
--- solution
const students = [
  { name: "Thabo", grade: 7 },
  { name: "Lina", grade: 8 }
];
for (const s of students) {
  console.log(s.name + " is in grade " + s.grade);
}
```
