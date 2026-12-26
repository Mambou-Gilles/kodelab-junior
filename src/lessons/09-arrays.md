---
number: 9
title: Arrays
tagline: Lists of items stored in one place.
status: full
minutes: 50
---

The card shows a robot with a row of treasure boxes: a sword, a shield and a potion, side by side, each with a number on it. That row is an **array**: one variable that holds a whole list. Shopping lists, high scores, players in a game, songs in a playlist: whenever you have many of the same kind of thing, you use an array.

## What is an array?

Without arrays, a list of pets needs one variable per pet: `pet1`, `pet2`, `pet3`… and what happens when you get a fourth pet? An array keeps the whole list together in **one** variable.

You make an array with **square brackets** `[ ]`, with commas between the items:

```js run
const pets = ["Dog", "Cat", "Fish"];
const scores = [40, 80, 95];
const empty = [];

console.log(pets);
console.log(scores);
console.log(empty);
```

Each value in the list is called an **item** (or *element*). An array can hold any type: strings, numbers, booleans, even other arrays.

```quiz
--- kind
choice
--- question
Which line makes an array?
--- right
`let pets = ["cat", "dog", "fish"];`
--- wrong
`let pets = "cat", "dog", "fish";`
`let pets = {cat, dog, fish};`
--- why
Arrays use square brackets and commas.
```

```quiz
--- kind
choice
--- question
Why use an array instead of 3 separate variables?
--- right
It keeps a list of things together under one name
--- wrong
Arrays can only hold one thing
Variables can't hold text
```

## Index: counting from 0

Every item has a position number called its **index**. Just like letters in a string (Topic 5), counting starts at **0**:

| Item | "Sword" | "Shield" | "Potion" |
| --- | --- | --- | --- |
| Index | 0 | 1 | 2 |

You get an item with its index in square brackets:

```js run
const items = ["Sword", "Shield", "Potion"];
console.log(items[0]); // Sword
console.log(items[1]); // Shield
console.log(items[5]); // undefined: there's nothing at index 5
```

```try
--- title
Pick a colour
--- steps
1. Create `colours` holding `"red"`, `"green"` and `"blue"`.
2. Print the item at index `2`.
3. Print the first item.
--- starter

--- tests
test("The console prints blue, then red", () => expect(logged()).toEqual(["blue", "red"]));
test("colours has the three colours", () => expect(colours).toEqual(["red", "green", "blue"]));
--- hint
The first item is at index `0`: `colours[0]`.
--- solution
const colours = ["red", "green", "blue"];
console.log(colours[2]);
console.log(colours[0]);
```

```quiz
--- kind
output
--- question
What does this print?
--- code
let colours = ["red", "green", "blue"];
console.log(colours[1]);
--- right
`green`
--- wrong
`red`
`blue`
--- why
Counting starts at 0: red is 0, green is 1.
```

## `.length`: how many items?

`.length` tells you how many items are in the array. As with strings, the **last** item is at `length - 1`:

```js run
const pets = ["Dog", "Cat", "Fish"];
console.log(pets.length);                // 3
console.log(pets[pets.length - 1]);      // Fish
```

```quiz
--- kind
output
--- question
What does this print?
--- code
let scores = [4, 8, 15, 16];
console.log(scores.length, scores[scores.length - 1]);
--- right
`4 16`
--- wrong
`3 16`
`4 15`
--- why
There are 4 items. The last one is at position length - 1, which is 3.
```

```quiz
--- kind
choice
--- question
What is `[].length`?
--- right
`0`
--- wrong
`1`
`undefined`
```

## Changing items

Put an index on the left of `=` to change that item:

```js run
const team = ["Ana", "Ben", "Cleo"];
team[1] = "Bongani";
console.log(team); // ["Ana", "Bongani", "Cleo"]
```

Wait: `team` is a `const`, so how can it change? `const` locks the **box**, not what's inside it. You can't put a whole new array in `team`, but you can change the items in the array it holds.

```quiz
--- kind
output
--- question
What does this print?
--- code
let snacks = ["chips", "apple"];
snacks[0] = "popcorn";
console.log(snacks);
--- right
`["popcorn", "apple"]`
--- wrong
`["chips", "apple"]`
`["popcorn", "chips", "apple"]`
--- why
Putting a value at position 0 replaces what was there.
```

```quiz
--- kind
fill
--- question
Fill in the gap to change "b" into "z".
--- code
let letters = ["a", "b", "c"];
letters[___] = "z";
--- right
`1`
--- wrong
`2`
`"b"`
```

## Adding and removing items

| Method | Does | Where |
| --- | --- | --- |
| `.push(x)` | adds `x` | at the **end** |
| `.pop()` | removes and gives back | the **last** item |
| `.unshift(x)` | adds `x` | at the **start** |
| `.shift()` | removes and gives back | the **first** item |

```js run
const pets = ["Dog", "Cat", "Fish"];
pets.push("Bird");
console.log(pets); // ["Dog", "Cat", "Fish", "Bird"]

const last = pets.pop();
console.log(last); // Bird
console.log(pets); // ["Dog", "Cat", "Fish"]

pets.unshift("Hamster");
console.log(pets); // ["Hamster", "Dog", "Cat", "Fish"]
```

Here's the card's example again, now that you know all the parts:

```js run
const pets = ["Dog", "Cat", "Fish"];

console.log(pets[0]); // Dog
pets.push("Bird");
console.log(pets.length); // 4
```

```try
--- title
Pack your bag
--- steps
1. Create `bag` holding `"Map"` and `"Torch"`.
2. Use `push` to add `"Snack"` to the end.
3. Use `unshift` to add `"Rope"` to the start.
4. Print `bag.length`. It should be `4`.
--- starter

--- tests
test("bag is Rope, Map, Torch, Snack", () => expect(bag).toEqual(["Rope", "Map", "Torch", "Snack"]));
test("The console prints 4", () => expect(logged()).toEqual(["4"]));
test("You used push and unshift", () => check(source().includes(".push(") && source().includes(".unshift("), "Use bag.push(...) and bag.unshift(...)"));
--- hint
`bag.push("Snack");` then `bag.unshift("Rope");`
--- solution
const bag = ["Map", "Torch"];
bag.push("Snack");
bag.unshift("Rope");
console.log(bag.length);
```

```quiz
--- kind
output
--- question
What does this print?
--- code
let queue = ["Ana", "Ben"];
queue.push("Cy");
queue.shift();
console.log(queue);
--- right
`["Ben", "Cy"]`
--- wrong
`["Ana", "Ben"]`
`["Ana", "Ben", "Cy"]`
--- why
`push` adds to the end. `shift` takes away the first item.
```

## Searching an array

| Method | Question | Answer |
| --- | --- | --- |
| `.includes(x)` | Is `x` in the list? | `true` or `false` |
| `.indexOf(x)` | Where is `x`? | its index, or `-1` |

```js run
const fruits = ["apple", "banana", "mango"];
console.log(fruits.includes("mango")); // true
console.log(fruits.indexOf("banana")); // 1
console.log(fruits.indexOf("kiwi"));   // -1
```

You'll also meet `.join()`, which glues all the items into one string, with whatever you put between them:

```js run
const words = ["Coding", "is", "fun"];
console.log(words.join(" ")); // Coding is fun
console.log(words.join("-")); // Coding-is-fun
```

```quiz
--- kind
output
--- question
What does this print?
--- code
let fruits = ["apple", "pear", "plum"];
console.log(fruits.includes("pear"), fruits.indexOf("kiwi"));
--- right
`true -1`
--- wrong
`true 1`
`false -1`
--- why
`indexOf` gives -1 when the item isn't there.
```

```quiz
--- kind
choice
--- question
Which gives the position of "pear" in the array above?
--- right
`fruits.indexOf("pear")`
--- wrong
`fruits.includes("pear")`
`fruits["pear"]`
```

## Looping over an array

```video
--- src
loop-array.mp4
--- title
A for loop visits every robot
--- length
1 min 27 s
```

Loops (Topic 7) and arrays are best friends. Use the index as the loop counter, from `0` up to (but not including) `length`:

```js run
const pets = ["Dog", "Cat", "Fish"];
for (let i = 0; i < pets.length; i++) {
  console.log(i + ": " + pets[i]);
}
```

`i < pets.length` (not `<=`) is important: the last index is `length - 1`.

There's a simpler loop when you don't need the index: `for...of` gives you each **item** in turn:

```js run
const pets = ["Dog", "Cat", "Fish"];
for (const pet of pets) {
  console.log("I love my " + pet);
}
```

```try
--- title
Add up the scores
--- steps
1. Create `scores` holding `10`, `25` and `15`.
2. Create `total` with `let`, starting at `0`.
3. Use a `for...of` loop to add each score to `total`.
4. Print `total`. It should be `50`.
--- starter

--- tests
test("total is 50", () => expect(total).toBe(50));
test("The console prints 50", () => expect(logged()).toEqual(["50"]));
test("You used for...of", () => check(/for\s*\(\s*(const|let)\s+\w+\s+of\s+scores\s*\)/.test(source()), "Use for (const score of scores) { ... }"));
--- hint
`for (const score of scores) { total += score; }`
--- solution
const scores = [10, 25, 15];
let total = 0;
for (const score of scores) {
  total += score;
}
console.log(total);
```

```quiz
--- kind
output
--- question
What does this print?
--- code
let nums = [3, 5, 2];
let total = 0;
for (let n of nums) {
  total += n;
}
console.log(total);
--- right
`10`
--- wrong
`3`
`352`
--- why
`for...of` gives you each item in turn: 3 + 5 + 2.
```

## Arrays and functions

Functions (Topic 8) can take an array as an input, and give one back:

```js run
function biggest(numbers) {
  let best = numbers[0];
  for (const n of numbers) {
    if (n > best) {
      best = n;
    }
  }
  return best;
}

console.log(biggest([4, 19, 7])); // 19
console.log(biggest([3, 1]));     // 3
```

```quiz
--- kind
output
--- question
What does this print?
--- code
function biggest(list) {
  let best = list[0];
  for (let n of list) {
    if (n > best) best = n;
  }
  return best;
}
console.log(biggest([7, 12, 3]));
--- right
`12`
--- wrong
`7`
`3`
```

```quiz
--- kind
choice
--- question
What does a function get when you pass it an array?
--- right
The whole list, so it can loop over it
--- wrong
Only the first item
A copy with no items
```

## Common mistakes

**1. Starting from 1.** The first item is `list[0]`, not `list[1]`.

**2. `<=` in the loop.** `i <= list.length` goes one step too far and gives `undefined` at the end. Use `i < list.length`.

**3. `.length()` with brackets.** `length` is not a method: `list.length`.

**4. Forgetting commas.** `["a" "b"]` is an error. Write `["a", "b"]`.

**5. Thinking `push` returns the array.** `push` changes the array and gives back its new length. Don't write `list = list.push(x)`.

```quiz
--- kind
output
--- question
What does this print?
--- code
let items = ["a", "b", "c"];
console.log(items[3]);
--- right
`undefined`
--- wrong
`c`
`3`
--- why
The last index is 2. Position 3 doesn't exist.
```

## Recap

- An array is a list in square brackets: `["a", "b", "c"]`.
- Items have an index starting at **0**. The last one is at `length - 1`.
- Change an item with `list[i] = value`.
- `push` / `pop` work at the end; `unshift` / `shift` work at the start.
- `includes`, `indexOf` and `join` search and combine.
- Loop with `for (let i = 0; i < list.length; i++)`, or `for (const item of list)`.

```exercise
--- title
My favourite foods
--- case
Your recipe app starts with your favourites. Store three foods you like, as strings, in an array called `foods`, and print the array.
--- steps
1. Create `foods` holding three foods you like, as strings.
2. Print the array.
--- starter

--- tests
test("foods is an array of 3 strings", () => { check(Array.isArray(foods), "Use square brackets to make an array."); expect(foods.length).toBe(3); check(foods.every((f) => typeof f === "string"), "Every food should be a string in quotes."); });
test("You printed it", () => expect(logged().length).toBe(1));
--- hint
`const foods = ["pizza", "rice", "mango"];`
--- solution
const foods = ["pizza", "rice", "mango"];
console.log(foods);
```

```exercise
--- title
First and last
--- case
A space quiz lists the inner planets. Store `"Mercury"`, `"Venus"`, `"Earth"` and `"Mars"` in `planets`, then print the first planet, and the last planet using `length - 1` (so it would still work if planets were added).
--- steps
1. Create `planets` holding `"Mercury"`, `"Venus"`, `"Earth"` and `"Mars"`.
2. Print the first planet.
3. Print the last planet using `length - 1`.
--- starter

--- tests
test("The console prints Mercury, then Mars", () => expect(logged()).toEqual(["Mercury", "Mars"]));
test("You used length - 1", () => check(/planets\[\s*planets\.length\s*-\s*1\s*\]/.test(source()), "Use planets[planets.length - 1]"));
--- hint
`planets[0]` and `planets[planets.length - 1]`.
--- solution
const planets = ["Mercury", "Venus", "Earth", "Mars"];
console.log(planets[0]);
console.log(planets[planets.length - 1]);
```

```exercise
--- title
Fix the index
--- case
The medal table should announce the first medal, `"Gold"`, but this code announces `"Silver"`. Arrays count from 0: fix the index.
--- prompt
This code should print `"Gold"`, the first medal, but it prints `"Silver"`.
--- steps
1. Fix the index.
--- starter
const medals = ["Gold", "Silver", "Bronze"];
console.log(medals[1]);
--- tests
test("The console prints Gold", () => expect(logged()).toEqual(["Gold"]));
--- hint
Counting starts at 0.
--- solution
const medals = ["Gold", "Silver", "Bronze"];
console.log(medals[0]);
```

```exercise
--- title
Swap a player
--- case
A five-a-side team changes a player. Store `"Lebo"`, `"Tom"` and `"Aisha"` in `team`, swap `"Tom"` for `"Kofi"` using his index, and print `team`.
--- steps
1. Create `team` holding `"Lebo"`, `"Tom"` and `"Aisha"`.
2. Change `"Tom"` to `"Kofi"` using his index.
3. Print `team`.
--- starter

--- tests
test("team is Lebo, Kofi, Aisha", () => expect(team).toEqual(["Lebo", "Kofi", "Aisha"]));
test("You changed it with an index", () => check(/team\[\s*1\s*\]\s*=/.test(source()), "Write team[1] = \"Kofi\";"));
--- hint
Tom is at index 1.
--- solution
const team = ["Lebo", "Tom", "Aisha"];
team[1] = "Kofi";
console.log(team);
```

```exercise
--- title
Eat the last cookie
--- case
A cookie `jar` holds `"choc"`, `"oat"` and `"ginger"`. Someone takes the last cookie: use `pop` and save it in `eaten`. Print `eaten`, then `jar.length` to show how many are left.
--- steps
1. Create `jar` holding `"choc"`, `"oat"` and `"ginger"`.
2. Use `pop` to take out the last cookie and save it in `eaten`.
3. Print `eaten`, then `jar.length`.
--- starter

--- tests
test("eaten is ginger", () => expect(eaten).toBe("ginger"));
test("The console prints ginger, then 2", () => expect(logged()).toEqual(["ginger", "2"]));
--- hint
`const eaten = jar.pop();`
--- solution
const jar = ["choc", "oat", "ginger"];
const eaten = jar.pop();
console.log(eaten);
console.log(jar.length);
```

```exercise
--- title
Is it on the list?
--- case
A party has a guest list: `guests` holds `"Nia"`, `"Sipho"` and `"Max"`. When `"Sipho"` arrives, check the list with `includes`: if he's on it, print `"Come in!"`, otherwise print `"Sorry"`.
--- steps
1. Create `guests` holding `"Nia"`, `"Sipho"` and `"Max"`.
2. If `guests` includes `"Sipho"`, print `"Come in!"`. Otherwise print `"Sorry"`.
--- starter

--- tests
test('The console prints "Come in!"', () => expect(logged()).toEqual(["Come in!"]));
test("You used includes", () => check(source().includes(".includes("), "Use guests.includes(\"Sipho\")"));
--- hint
`if (guests.includes("Sipho")) { ... } else { ... }`
--- solution
const guests = ["Nia", "Sipho", "Max"];
if (guests.includes("Sipho")) {
  console.log("Come in!");
} else {
  console.log("Sorry");
}
```

```exercise
--- title
Shopping list
--- case
Your shopping `list` holds `"eggs"`, `"milk"` and `"bread"`. Print it as a numbered list with a loop, starting from 1: `"1. eggs"`, `"2. milk"`, `"3. bread"`.
--- steps
1. Create `list` holding `"eggs"`, `"milk"` and `"bread"`.
2. Use a loop to print each item with its number, starting from 1: `"1. eggs"`, `"2. milk"`, `"3. bread"`.
--- starter

--- tests
test("The console prints a numbered list", () => expect(logged()).toEqual(["1. eggs", "2. milk", "3. bread"]));
test("You used a loop", () => check(/for\s*\(/.test(source()), "Use a for loop over the list."));
--- hint
The index starts at 0, so print `(i + 1) + ". " + list[i]`.
--- solution
const list = ["eggs", "milk", "bread"];
for (let i = 0; i < list.length; i++) {
  console.log((i + 1) + ". " + list[i]);
}
```

```exercise
--- title
Fix the loop
--- case
This loop prints the three animals, then an extra `undefined`, because it goes one step too far. Fix the condition so it only prints the animals in the array.
--- prompt
This loop prints an extra `undefined` at the end.
--- steps
1. Fix the condition so it only prints the three animals.
--- starter
const animals = ["lion", "zebra", "rhino"];
for (let i = 0; i <= animals.length; i++) {
  console.log(animals[i]);
}
--- tests
test("The console prints lion, zebra, rhino", () => expect(logged()).toEqual(["lion", "zebra", "rhino"]));
--- hint
The last index is `length - 1`, so the loop should stop before `length`. Use `<`.
--- solution
const animals = ["lion", "zebra", "rhino"];
for (let i = 0; i < animals.length; i++) {
  console.log(animals[i]);
}
```

```exercise
--- title
Count the passes
--- case
A teacher wants to know how many students passed. `marks` holds `45`, `72`, `38`, `90` and `61`, and a pass is `50` or more. Count the passes with a loop and an `if`, then print the count. It should be `3`.
--- steps
1. Create `marks` holding `45`, `72`, `38`, `90` and `61`.
2. Count how many marks are `50` or more, using a loop and an `if`.
3. Print the count. It should be `3`.
--- starter

--- tests
test("The console prints 3", () => expect(logged()).toEqual(["3"]));
test("You used a loop", () => check(/for\s*\(/.test(source()), "Loop over the marks."));
--- hint
Make `let passes = 0;` before the loop, and `passes++` inside an `if`.
--- solution
const marks = [45, 72, 38, 90, 61];
let passes = 0;
for (const mark of marks) {
  if (mark >= 50) {
    passes++;
  }
}
console.log(passes);
```

```exercise
--- title
Challenge: high-score list
--- case
A game keeps a high-score list. Write `addScore(list, score)`, which adds `score` to the end of `list` and returns the new `list.length`, and `best(list)`, which returns the biggest number in the list using a loop. Test them: make `scores` holding `120` and `80`, call `addScore(scores, 200)`, then print `best(scores)`.
--- steps
1. Write a function `addScore(list, score)` that pushes `score` onto `list` and returns the new `list.length`.
2. Write a function `best(list)` that returns the biggest number in `list`, using a loop.
3. Test them: create `scores` holding `120` and `80`, call `addScore(scores, 200)`, then print `best(scores)`.
--- starter

--- tests
test("addScore adds the score and returns the new length", () => { const l = [1]; expect(addScore(l, 5)).toBe(2); expect(l).toEqual([1, 5]); });
test("best finds the biggest number", () => { expect(best([3, 9, 4])).toBe(9); expect(best([7])).toBe(7); });
test("The console prints 200", () => expect(logged()).toEqual(["200"]));
--- hint
In `best`, start with `let top = list[0];` and replace it whenever you find a bigger number.
--- solution
function addScore(list, score) {
  list.push(score);
  return list.length;
}

function best(list) {
  let top = list[0];
  for (const n of list) {
    if (n > top) {
      top = n;
    }
  }
  return top;
}

const scores = [120, 80];
addScore(scores, 200);
console.log(best(scores));
```
