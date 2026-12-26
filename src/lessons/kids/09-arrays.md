---
number: 9
title: Arrays
tagline: Keep a whole list in one box.
status: full
minutes: 15
---

An **array** is a list. One box holds many things!

## Make a list

Use square brackets `[ ]` and commas.

```js run
const pets = ["Dog", "Cat", "Fish"];
console.log(pets);
```

```quiz
--- kind
choice
--- question
Which line makes a list?
--- right
`let toys = ["ball", "car"];`
--- wrong
`let toys = "ball", "car";`
`let toys = (ball car);`
```

```quiz
--- kind
choice
--- question
What goes between the items of a list?
--- right
Commas
--- wrong
Full stops
Nothing
```

## Get one item

Each item has a number. Counting starts at **0**!

| Item | "Dog" | "Cat" | "Fish" |
| --- | --- | --- | --- |
| Number | 0 | 1 | 2 |

```js run
const pets = ["Dog", "Cat", "Fish"];
console.log(pets[0]);
console.log(pets[2]);
```

```try
--- title
Pick a colour
--- steps
1. Type `const colours = ["red", "green", "blue"];`
2. Show `colours[1]`.
--- starter

--- tests
test("The console shows green", () => expect(logged()).toEqual(["green"]));
--- hint
`console.log(colours[1]);`
--- solution
const colours = ["red", "green", "blue"];
console.log(colours[1]);
```

```quiz
--- kind
output
--- question
What does this show?
--- code
let fruits = ["apple", "banana", "cherry"];
console.log(fruits[0]);
--- right
`apple`
--- wrong
`banana`
`cherry`
--- why
The first item is number 0.
```

## Add and count

| Tool | Job |
| --- | --- |
| `.push("x")` | add to the **end** |
| `.pop()` | take the last one off |
| `.length` | how many items? |

```try
--- title
Pack your bag
--- steps
1. Type `const bag = ["Map", "Torch"];`
2. Type `bag.push("Snack");`
3. Show `bag.length`. It should be `3`.
--- starter

--- tests
test("The console shows 3", () => expect(logged()).toEqual(["3"]));
test("You used push", () => check(source().includes(".push("), "Use bag.push(\"Snack\")"));
--- hint
`console.log(bag.length);`
--- solution
const bag = ["Map", "Torch"];
bag.push("Snack");
console.log(bag.length);
```

```quiz
--- kind
output
--- question
What does this show?
--- code
let pets = ["cat"];
pets.push("dog");
console.log(pets.length);
--- right
`2`
--- wrong
`1`
`dog`
```

## Loop over a list

```video
--- src
loop-array.mp4
--- title
A for loop visits every robot
--- length
1 min 27 s
```

`for...of` gives you each item, one at a time.

```try
--- title
Say hi to everyone
--- steps
1. Type `const friends = ["Ana", "Ben"];`
2. Type `for (const friend of friends) {`
3. Inside, show `"Hi " + friend`. Close with `}`.
--- starter

--- tests
test("The console shows Hi Ana, then Hi Ben", () => expect(logged()).toEqual(["Hi Ana", "Hi Ben"]));
--- hint
`console.log("Hi " + friend);`
--- solution
const friends = ["Ana", "Ben"];
for (const friend of friends) {
  console.log("Hi " + friend);
}
```

```quiz
--- kind
output
--- question
What does this show?
--- code
for (let c of ["red", "blue"]) {
  console.log(c);
}
--- right
`red` then `blue`
--- wrong
`red`
`0` then `1`
```

## What you learned

- An array is a list: `["a", "b", "c"]`.
- `list[0]` is the **first** item.
- `.push()` adds, `.length` counts.
- `for (const item of list)` visits every item.

```exercise
--- title
Fruit list
--- case
Make a fruit list! Put `"apple"`, `"banana"` and `"mango"` in `fruits`, and show `fruits`.
--- steps
1. Make `fruits` with `"apple"`, `"banana"` and `"mango"`.
2. Show `fruits`.
--- starter

--- tests
test("fruits has the three fruits", () => expect(fruits).toEqual(["apple", "banana", "mango"]));
--- hint
`const fruits = ["apple", "banana", "mango"];`
--- solution
const fruits = ["apple", "banana", "mango"];
console.log(fruits);
```

```exercise
--- title
The first one
--- case
Medal time. Put `"Gold"`, `"Silver"` and `"Bronze"` in `medals`, and show the first medal.
--- steps
1. Make `medals` with `"Gold"`, `"Silver"` and `"Bronze"`.
2. Show the first medal.
--- starter

--- tests
test("The console shows Gold", () => expect(logged()).toEqual(["Gold"]));
--- hint
The first one is number 0: `medals[0]`.
--- solution
const medals = ["Gold", "Silver", "Bronze"];
console.log(medals[0]);
```

```exercise
--- title
How many?
--- case
How many toys? Put `"ball"`, `"kite"`, `"car"` and `"doll"` in `toys`, and show how many there are.
--- steps
1. Make `toys` with `"ball"`, `"kite"`, `"car"` and `"doll"`.
2. Show `toys.length`.
--- starter

--- tests
test("The console shows 4", () => expect(logged()).toEqual(["4"]));
--- hint
`console.log(toys.length);`
--- solution
const toys = ["ball", "kite", "car", "doll"];
console.log(toys.length);
```

```exercise
--- title
Add a pet
--- case
You got a fish! Put `"Dog"` and `"Cat"` in `pets`, add `"Fish"` to the end with `push`, then show `pets[2]`.
--- steps
1. Make `pets` with `"Dog"` and `"Cat"`.
2. Push `"Fish"` onto the end.
3. Show `pets[2]`.
--- starter

--- tests
test("The console shows Fish", () => expect(logged()).toEqual(["Fish"]));
test("You used push", () => check(source().includes(".push("), "Use pets.push(\"Fish\")"));
--- hint
`pets.push("Fish");`
--- solution
const pets = ["Dog", "Cat"];
pets.push("Fish");
console.log(pets[2]);
```

```exercise
--- title
Every animal
--- case
Visit the zoo! Put `"lion"`, `"zebra"` and `"rhino"` in `animals`, and use `for...of` to show each one.
--- steps
1. Make `animals` with `"lion"`, `"zebra"` and `"rhino"`.
2. Use `for...of` to show each animal.
--- starter

--- tests
test("The console shows lion, zebra, rhino", () => expect(logged()).toEqual(["lion", "zebra", "rhino"]));
test("You used a loop", () => check(/for\s*\(/.test(source()), "Use for (const animal of animals)"));
--- hint
`for (const animal of animals) { console.log(animal); }`
--- solution
const animals = ["lion", "zebra", "rhino"];
for (const animal of animals) {
  console.log(animal);
}
```

```exercise
--- title
Challenge: add the scores
--- case
Add up the game. Put `10`, `20` and `30` in `scores`, start a `total` at `0`, add every score with a loop, then show `total`.
--- steps
1. Make `scores` with `10`, `20` and `30`.
2. Make `let total = 0;`
3. Loop over `scores` and add each one: `total += score;`
4. After the loop, show `total`.
--- starter

--- tests
test("The console shows 60", () => expect(logged()).toEqual(["60"]));
--- hint
`for (const score of scores) { total += score; }`
--- solution
const scores = [10, 20, 30];
let total = 0;
for (const score of scores) {
  total += score;
}
console.log(total);
```
