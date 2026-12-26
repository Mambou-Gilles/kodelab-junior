---
number: 12
title: Advanced Arrays
tagline: Change, filter and search whole lists in one line.
status: full
minutes: 50
---

The card shows a conveyor belt of scores going through three machines: one **doubles** every score, one **filters** out low scores, and one **finds** a winner. These machines are array methods that take a small function and use it on every item. They replace a lot of loops with one short, clear line. Now that you know arrow functions (Topic 11), you're ready for them.

## Functions as inputs

```video
--- src
array-methods.mp4
--- title
map, filter and reduce
--- length
1 min 25 s
```

All the methods in this lesson take a **function** as their input. The array calls your function once for each item, passing the item in:

```js run
const pets = ["Dog", "Cat", "Fish"];
pets.forEach(pet => console.log("I love my " + pet));
```

Read it as: "for each `pet` in `pets`, print a message". `forEach` is like a `for...of` loop written as a method. You'll usually write the function as an arrow, right inside the brackets.

The function can also take a second input: the **index**:

```js run
const pets = ["Dog", "Cat", "Fish"];
pets.forEach((pet, i) => console.log(`${i}: ${pet}`));
```

```quiz
--- kind
choice
--- question
In `nums.map(double)`, what is `double`?
--- right
A function given to `map` as an input
--- wrong
A number
A new array
--- why
You can hand a function to another function. `map` calls it for every item.
```

```quiz
--- kind
output
--- question
What does this print?
--- code
function twice(job) {
  job();
  job();
}
twice(() => console.log("hop"));
--- right
`hop` then `hop`
--- wrong
`hop`
Nothing
```

## `.map()`: change every item

`.map()` builds a **new array** with the same number of items. Each new item is whatever your function returns:

```js run
const scores = [40, 80, 95];
const doubled = scores.map(s => s * 2);
console.log(doubled); // [80, 160, 190]
console.log(scores);  // [40, 80, 95]: the original is unchanged
```

```js run
const names = ["ana", "ben"];
console.log(names.map(n => n.toUpperCase())); // ["ANA", "BEN"]
```

```try
--- title
Add tax
--- steps
1. Create `prices` holding `10`, `20` and `50`.
2. Create `withTax` using `map`: each price plus `5`.
3. Print `withTax`.
--- starter

--- tests
test("withTax is 15, 25, 55", () => expect(withTax).toEqual([15, 25, 55]));
test("You used map", () => check(source().includes(".map("), "Use prices.map(p => p + 5)"));
--- hint
`const withTax = prices.map(p => p + 5);`
--- solution
const prices = [10, 20, 50];
const withTax = prices.map(p => p + 5);
console.log(withTax);
```

```quiz
--- kind
output
--- question
What does this print?
--- code
let nums = [1, 2, 3];
console.log(nums.map((n) => n * 10));
--- right
`[10, 20, 30]`
--- wrong
`[1, 2, 3]`
`60`
--- why
`map` makes a new array with every item changed.
```

## `.filter()`: keep some items

`.filter()` builds a new array with only the items where your function returns `true`:

```js run
const scores = [40, 80, 95, 30];
const passed = scores.filter(s => s >= 50);
console.log(passed); // [80, 95]
```

```try
--- title
Short words only
--- steps
1. Create `words` holding `"cat"`, `"elephant"`, `"dog"` and `"giraffe"`.
2. Create `short` with `filter`: keep words whose `length` is `3` or less.
3. Print `short`.
--- starter

--- tests
test("short is cat and dog", () => expect(short).toEqual(["cat", "dog"]));
test("You used filter", () => check(source().includes(".filter("), "Use words.filter(w => w.length <= 3)"));
--- hint
`words.filter(w => w.length <= 3)`
--- solution
const words = ["cat", "elephant", "dog", "giraffe"];
const short = words.filter(w => w.length <= 3);
console.log(short);
```

```quiz
--- kind
output
--- question
What does this print?
--- code
let ages = [5, 14, 9, 17];
console.log(ages.filter((a) => a >= 10));
--- right
`[14, 17]`
--- wrong
`[5, 9]`
`true`
--- why
`filter` keeps only the items where the test is true.
```

## `.find()` and `.findIndex()`

`.find()` gives back the **first item** that passes your test (not an array), or `undefined` if none does. `.findIndex()` gives its **index**, or `-1`:

```js run
const scores = [40, 80, 95];
console.log(scores.find(s => s > 90));      // 95
console.log(scores.find(s => s > 100));     // undefined
console.log(scores.findIndex(s => s > 50)); // 1
```

They're most useful with arrays of objects:

```js run
const players = [
  { name: "Ana", score: 120 },
  { name: "Ben", score: 95 }
];
const ben = players.find(p => p.name === "Ben");
console.log(ben.score); // 95
```

Here's the card's whole example:

```js run
const scores = [40, 80, 95];
const doubled = scores.map(s => s * 2);
const passed = scores.filter(s => s >= 50);
const topScore = scores.find(s => s > 90);
console.log(doubled);  // [80, 160, 190]
console.log(passed);   // [80, 95]
console.log(topScore); // 95
```

```quiz
--- kind
output
--- question
What does this print?
--- code
let words = ["sky", "sun", "moon"];
console.log(words.find((w) => w.startsWith("s")), words.findIndex((w) => w === "moon"));
--- right
`sky 2`
--- wrong
`sun 2`
`["sky", "sun"] 2`
--- why
`find` gives the first match only.
```

```quiz
--- kind
output
--- question
What does this print?
--- code
console.log([1, 2, 3].find((n) => n > 5));
--- right
`undefined`
--- wrong
`-1`
`[]`
--- why
When nothing matches, `find` gives `undefined` (and `findIndex` gives -1).
```

## `.some()` and `.every()`

These answer yes/no questions about the whole array:

| Method | Question |
| --- | --- |
| `.some(fn)` | Does **at least one** item pass? |
| `.every(fn)` | Do **all** items pass? |

```js run
const ages = [12, 15, 9];
console.log(ages.some(a => a < 10));   // true
console.log(ages.every(a => a >= 10)); // false
```

```quiz
--- kind
output
--- question
What does this print?
--- code
let marks = [8, 4, 9];
console.log(marks.some((m) => m < 5), marks.every((m) => m < 5));
--- right
`true false`
--- wrong
`false true`
`true true`
--- why
`some`: at least one passes. `every`: all of them pass.
```

```quiz
--- kind
choice
--- question
Which checks that **all** players have more than 0 lives?
--- right
`players.every((p) => p.lives > 0)`
--- wrong
`players.some((p) => p.lives > 0)`
`players.filter((p) => p.lives > 0)`
```

## `.reduce()`: boil it down to one value

`.reduce()` walks through the array and keeps a running result, like a total. It takes a function with **two** inputs (the result so far, and the current item) and a **starting value**:

```js run
const coins = [5, 10, 20];
const total = coins.reduce((sum, c) => sum + c, 0);
console.log(total); // 35
```

| Step | `sum` | `c` | returns |
| --- | --- | --- | --- |
| 1 | 0 (start) | 5 | 5 |
| 2 | 5 | 10 | 15 |
| 3 | 15 | 20 | 35 |

`reduce` can be tricky at first. For a simple total, a `for...of` loop is fine too; use whichever you find clearer.

```try
--- title
Total steps
--- steps
1. Create `steps` holding `3000`, `4500` and `2500`.
2. Create `total` with `reduce`, starting from `0`.
3. Print `total`. It should be `10000`.
--- starter

--- tests
test("total is 10000", () => expect(total).toBe(10000));
test("You used reduce with a start of 0", () => check(/\.reduce\([\s\S]*,\s*0\s*\)/.test(source()), "Use steps.reduce((sum, s) => sum + s, 0)"));
--- hint
`const total = steps.reduce((sum, s) => sum + s, 0);`
--- solution
const steps = [3000, 4500, 2500];
const total = steps.reduce((sum, s) => sum + s, 0);
console.log(total);
```

```quiz
--- kind
output
--- question
What does this print?
--- code
let cart = [2, 5, 3];
console.log(cart.reduce((sum, n) => sum + n, 0));
--- right
`10`
--- wrong
`253`
`[2, 5, 3]`
--- why
`reduce` carries a running total through the array, starting at 0.
```

## Sorting, and the number trap

`.sort()` puts items in order. It **changes the original array**. For words, it works as expected:

```js run
const names = ["Zoe", "Ali", "Mia"];
names.sort();
console.log(names); // ["Ali", "Mia", "Zoe"]
```

But numbers have a trap: by default `sort` compares them **as text**, so `"100"` comes before `"25"` (because `1` comes before `2`):

```js run
const nums = [25, 100, 3];
nums.sort();
console.log(nums); // [100, 25, 3]: wrong!

nums.sort((a, b) => a - b);
console.log(nums); // [3, 25, 100]: smallest first

nums.sort((a, b) => b - a);
console.log(nums); // [100, 25, 3]: biggest first
```

Always pass `(a, b) => a - b` (or `b - a`) when sorting numbers.

```quiz
--- kind
output
--- question
What does this print?
--- code
console.log([10, 9, 100].sort());
--- right
`[10, 100, 9]`
--- wrong
`[9, 10, 100]`
`[100, 10, 9]`
--- why
Without a compare function, `sort` sorts as text: "10" comes before "9".
```

```quiz
--- kind
output
--- question
What does this print?
--- code
console.log([10, 9, 100].sort((a, b) => a - b));
--- right
`[9, 10, 100]`
--- wrong
`[10, 100, 9]`
`[100, 10, 9]`
```

## Chaining methods

`map` and `filter` return arrays, so you can chain another method straight after:

```js run
const scores = [40, 80, 95, 30];
const bonus = scores
  .filter(s => s >= 50)
  .map(s => s + 10);
console.log(bonus); // [90, 105]
```

Read it top to bottom: keep the passes, then add 10 to each.

```quiz
--- kind
output
--- question
What does this print?
--- code
let nums = [1, 2, 3, 4];
console.log(nums.filter((n) => n % 2 === 0).map((n) => n * n));
--- right
`[4, 16]`
--- wrong
`[1, 9]`
`[2, 4]`
--- why
First keep the even numbers [2, 4], then square them.
```

```quiz
--- kind
choice
--- question
In a chain like `list.filter(...).map(...)`, which runs first?
--- right
`filter`
--- wrong
`map`
They run at the same time
```

## Common mistakes

**1. Forgetting `return` in braces.** `scores.map(s => { s * 2 })` gives `[undefined, …]`. Drop the braces or add `return`.

**2. Expecting `map` to change the original.** It makes a **new** array. Save it in a variable.

**3. Using `filter` to get one item.** `filter` always returns an array. For one item, use `find`.

**4. Sorting numbers without a compare function.** Use `(a, b) => a - b`.

**5. No starting value in `reduce`.** Always give one, like `0`.

```quiz
--- kind
output
--- question
What does this print?
--- code
let nums = [1, 2];
let out = nums.map((n) => { n * 2 });
console.log(out);
--- right
`[undefined, undefined]`
--- wrong
`[2, 4]`
`[1, 2]`
--- why
With curly brackets, an arrow function needs `return`.
```

## Recap

- These methods take a function and use it on every item.
- `forEach` runs code for each item. `map` changes each item into a new array.
- `filter` keeps items that pass. `find` / `findIndex` get the first match.
- `some` / `every` answer yes/no. `reduce` boils the list down to one value.
- Sort numbers with `.sort((a, b) => a - b)`. Chain methods for short, readable code.

```exercise
--- title
Shout every name
--- case
A teacher calls the register in capitals. `names` holds `"amy"`, `"bo"` and `"cy"`. Use `forEach` to print each name in capitals.
--- steps
1. Create `names` holding `"amy"`, `"bo"` and `"cy"`.
2. Use `forEach` to print each name in capitals.
--- starter

--- tests
test("The console prints AMY, BO, CY", () => expect(logged()).toEqual(["AMY", "BO", "CY"]));
test("You used forEach", () => check(source().includes(".forEach("), "Use names.forEach(n => ...)"));
--- hint
`names.forEach(n => console.log(n.toUpperCase()));`
--- solution
const names = ["amy", "bo", "cy"];
names.forEach(n => console.log(n.toUpperCase()));
```

```exercise
--- title
Squares
--- case
A maths app needs square numbers. `nums` holds `1`, `2`, `3` and `4`. Make `squares` with `map`, each number times itself, and print `squares`.
--- steps
1. Create `nums` holding `1`, `2`, `3` and `4`.
2. Create `squares` using `map`: each number times itself.
3. Print `squares`.
--- starter

--- tests
test("squares is 1, 4, 9, 16", () => expect(squares).toEqual([1, 4, 9, 16]));
test("You used map", () => check(source().includes(".map("), "Use nums.map(n => n * n)"));
--- hint
`nums.map(n => n * n)`
--- solution
const nums = [1, 2, 3, 4];
const squares = nums.map(n => n * n);
console.log(squares);
```

```exercise
--- title
Fix the map
--- case
This `map` should double the numbers but gives `[undefined, undefined, undefined]`. Look at the arrow function's braces. Fix it so `doubled` is `[2, 4, 6]`.
--- prompt
This gives `[undefined, undefined, undefined]` instead of the doubled numbers.
--- steps
1. Fix it so `doubled` is `[2, 4, 6]`.
--- starter
const nums = [1, 2, 3];
const doubled = nums.map(n => { n * 2 });
console.log(doubled);
--- tests
test("doubled is 2, 4, 6", () => expect(doubled).toEqual([2, 4, 6]));
--- hint
Remove the braces, or add `return` inside them.
--- solution
const nums = [1, 2, 3];
const doubled = nums.map(n => n * 2);
console.log(doubled);
```

```exercise
--- title
Even numbers only
--- case
A game only uses even numbers. `nums` holds `3`, `8`, `11`, `14` and `20`. Make `evens` with `filter`, keeping only the even numbers, and print `evens`.
--- steps
1. Create `nums` holding `3`, `8`, `11`, `14` and `20`.
2. Create `evens` with `filter`, keeping only even numbers.
3. Print `evens`.
--- starter

--- tests
test("evens is 8, 14, 20", () => expect(evens).toEqual([8, 14, 20]));
test("You used filter", () => check(source().includes(".filter("), "Use nums.filter(...)"));
--- hint
Even means `n % 2 === 0`.
--- solution
const nums = [3, 8, 11, 14, 20];
const evens = nums.filter(n => n % 2 === 0);
console.log(evens);
```

```exercise
--- title
Find the book
--- case
A library app looks up a book. `books` holds `{ title: "Holes", pages: 233 }`, `{ title: "Matilda", pages: 240 }` and `{ title: "Wonder", pages: 310 }`. Use `find` to get the book titled `"Matilda"`, and print its `pages`.
--- steps
1. Create `books`: `{ title: "Holes", pages: 233 }`, `{ title: "Matilda", pages: 240 }`, `{ title: "Wonder", pages: 310 }`.
2. Use `find` to get the book with the title `"Matilda"`.
3. Print its `pages`.
--- starter

--- tests
test("The console prints 240", () => expect(logged()).toEqual(["240"]));
test("You used find", () => check(source().includes(".find("), "Use books.find(b => b.title === \"Matilda\")"));
--- hint
`const book = books.find(b => b.title === "Matilda");`
--- solution
const books = [
  { title: "Holes", pages: 233 },
  { title: "Matilda", pages: 240 },
  { title: "Wonder", pages: 310 }
];
const book = books.find(b => b.title === "Matilda");
console.log(book.pages);
```

```exercise
--- title
Everyone ready?
--- case
Before a race starts, the app checks the runners. `ready` holds `true`, `true` and `false`. Print whether **every** runner is ready, then whether **some** runner is ready.
--- steps
1. Create `ready` holding `true`, `true` and `false`.
2. Print whether **every** item is `true`.
3. Print whether **some** item is `true`.
--- starter

--- tests
test("The console prints false, then true", () => expect(logged()).toEqual(["false", "true"]));
test("You used every and some", () => check(source().includes(".every(") && source().includes(".some("), "Use ready.every(...) and ready.some(...)"));
--- hint
`ready.every(r => r === true)`
--- solution
const ready = [true, true, false];
console.log(ready.every(r => r === true));
console.log(ready.some(r => r === true));
```

```exercise
--- title
Basket total
--- case
A shopping app totals a `basket`: `{ item: "apple", price: 4 }`, `{ item: "bread", price: 18 }` and `{ item: "juice", price: 12 }`. Use `reduce`, starting from `0`, to add up all the prices, and print the total. It should be `34`.
--- steps
1. Create `basket`: `{ item: "apple", price: 4 }`, `{ item: "bread", price: 18 }`, `{ item: "juice", price: 12 }`.
2. Use `reduce` to add up all the prices, starting from `0`.
3. Print the total. It should be `34`.
--- starter

--- tests
test("The console prints 34", () => expect(logged()).toEqual(["34"]));
test("You used reduce", () => check(source().includes(".reduce("), "Use basket.reduce((sum, b) => sum + b.price, 0)"));
--- hint
`basket.reduce((sum, b) => sum + b.price, 0)`
--- solution
const basket = [
  { item: "apple", price: 4 },
  { item: "bread", price: 18 },
  { item: "juice", price: 12 }
];
const total = basket.reduce((sum, b) => sum + b.price, 0);
console.log(total);
```

```exercise
--- title
Fix the sort
--- case
These prices come out in a strange order, `[1000, 5, 70]`, because `sort` compares them as text. Fix the sort so the console shows `[5, 70, 1000]`, smallest first.
--- prompt
These numbers come out in the wrong order: `[1000, 5, 70]`.
--- steps
1. Fix the sort so it prints `[5, 70, 1000]`, smallest first.
--- starter
const nums = [70, 1000, 5];
nums.sort();
console.log(nums);
--- tests
test("nums is 5, 70, 1000", () => expect(nums).toEqual([5, 70, 1000]));
--- hint
Give `sort` a compare function: `(a, b) => a - b`.
--- solution
const nums = [70, 1000, 5];
nums.sort((a, b) => a - b);
console.log(nums);
```

```exercise
--- title
Names of the winners
--- case
A tournament wants the names of everyone who scored more than `50`. `players` holds `{ name: "Ana", score: 120 }`, `{ name: "Ben", score: 45 }` and `{ name: "Cleo", score: 90 }`. Chain `filter` and `map` to get just their **names**, and print the result.
--- steps
1. Create `players`: `{ name: "Ana", score: 120 }`, `{ name: "Ben", score: 45 }`, `{ name: "Cleo", score: 90 }`.
2. Chain `filter` and `map` to get the **names** of players who scored more than `50`.
3. Print the result.
--- starter

--- tests
test("The result is Ana and Cleo", () => expect(logged()).toEqual(["[\"Ana\", \"Cleo\"]"]));
test("You chained filter and map", () => check(source().includes(".filter(") && source().includes(".map("), "Use players.filter(...).map(...)"));
--- hint
`players.filter(p => p.score > 50).map(p => p.name)`
--- solution
const players = [
  { name: "Ana", score: 120 },
  { name: "Ben", score: 45 },
  { name: "Cleo", score: 90 }
];
const winners = players.filter(p => p.score > 50).map(p => p.name);
console.log(winners);
```

```exercise
--- title
Challenge: leaderboard
--- case
Build the leaderboard for four `players`: `{ name: "Ana", score: 120 }`, `{ name: "Ben", score: 95 }`, `{ name: "Cleo", score: 140 }` and `{ name: "Dan", score: 60 }`. Sort them from the **highest** score to the lowest, then use `forEach` with the index to print lines like `"1. Cleo - 140"`, `"2. Ana - 120"`, and so on.
--- steps
1. Create `players`: `{ name: "Ana", score: 120 }`, `{ name: "Ben", score: 95 }`, `{ name: "Cleo", score: 140 }`, `{ name: "Dan", score: 60 }`.
2. Sort them from the **highest** score to the lowest.
3. Use `forEach` with the index to print `"1. Cleo - 140"`, `"2. Ana - 120"`, and so on.
--- starter

--- tests
test("The console prints the leaderboard", () => expect(logged()).toEqual(["1. Cleo - 140", "2. Ana - 120", "3. Ben - 95", "4. Dan - 60"]));
test("You used sort and forEach", () => check(source().includes(".sort(") && source().includes(".forEach("), "Sort first, then forEach((p, i) => ...)"));
--- hint
Sort with `(a, b) => b.score - a.score`. The index starts at 0, so print `i + 1`.
--- solution
const players = [
  { name: "Ana", score: 120 },
  { name: "Ben", score: 95 },
  { name: "Cleo", score: 140 },
  { name: "Dan", score: 60 }
];
players.sort((a, b) => b.score - a.score);
players.forEach((p, i) => console.log(`${i + 1}. ${p.name} - ${p.score}`));
```
