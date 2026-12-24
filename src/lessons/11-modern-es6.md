---
number: 11
title: Modern ES6+ Tricks
tagline: Shortcuts that make your code shorter and clearer.
status: full
minutes: 50
---

The card shows a toolbox of modern shortcuts. In 2015, JavaScript got a big upgrade called **ES6**, and later years added more. These shortcuts don't let you do brand-new things, but they make everyday code much shorter and easier to read. You'll see them in almost every modern program, so it's worth knowing them well.

> The card's first box shows two backticks on each side. The correct form uses one: `` `Hello ${name}!` ``.

## Template literals

Joining text with `+` gets messy fast: `"Hi " + name + ", you have " + coins + " coins"`. A **template literal** uses **backticks** `` ` `` (usually the key under Esc) and puts values straight inside with `${ }`:

```js run
const name = "Alex";
const coins = 15;

console.log("Hi " + name + ", you have " + coins + " coins"); // old way
console.log(`Hi ${name}, you have ${coins} coins`);           // new way
```

Anything inside `${ }` is worked out first, so you can put sums and method calls in there:

```js run
const price = 20;
const qty = 3;
console.log(`Total: R${price * qty}`); // Total: R60
console.log(`Shout: ${"hello".toUpperCase()}`); // Shout: HELLO
```

Template literals can also go over several lines:

```js run
const poem = `Roses are red,
JavaScript is cool.`;
console.log(poem);
```

```try
--- title
Introduce yourself
--- steps
1. Create `name` holding `"Lerato"` and `age` holding `12`.
2. Create `intro` using a template literal: `"I'm Lerato and I'm 12 years old"`.
3. Print `intro`.
--- starter

--- tests
test("intro is the right sentence", () => expect(intro).toBe("I'm Lerato and I'm 12 years old"));
test("You used backticks and ${}", () => check(source().includes("`") && source().includes("${"), "Use backticks and ${name}, ${age}"));
--- hint
`` const intro = `I'm ${name} and I'm ${age} years old`; ``
--- solution
const name = "Lerato";
const age = 12;
const intro = `I'm ${name} and I'm ${age} years old`;
console.log(intro);
```

```quiz
--- kind
output
--- question
What does this print?
--- code
let a = 3;
let b = 4;
console.log(`${a} + ${b} = ${a + b}`);
--- right
`3 + 4 = 7`
--- wrong
`${a} + ${b} = ${a + b}`
`3 + 4 = 34`
--- why
Anything inside `${}` runs as code.
```

## The ternary operator `? :`

When an `if / else` just picks between two values, the **ternary operator** does it in one line:

```
condition ? valueIfTrue : valueIfFalse
```

```js run
const coins = 15;

let msg;
if (coins >= 10) {
  msg = "Rich!";
} else {
  msg = "Save up!";
}

const msg2 = coins >= 10 ? "Rich!" : "Save up!"; // same thing, one line
console.log(msg, msg2);
```

Read `?` as "if so" and `:` as "otherwise". Use it for short choices; for anything bigger, a normal `if` is easier to read.

```try
--- title
Day or night
--- steps
1. Create `hour` holding `21`.
2. Create `greeting` using a ternary: `"Good day"` if `hour` is less than `18`, otherwise `"Good night"`.
3. Print `greeting`.
--- starter

--- tests
test('greeting is "Good night"', () => expect(greeting).toBe("Good night"));
test("You used ? and :", () => check(/\?[^:]*:/.test(source()), "Use hour < 18 ? \"Good day\" : \"Good night\""));
--- hint
`const greeting = hour < 18 ? "Good day" : "Good night";`
--- solution
const hour = 21;
const greeting = hour < 18 ? "Good day" : "Good night";
console.log(greeting);
```

```quiz
--- kind
output
--- question
What does this print?
--- code
let age = 9;
console.log(age >= 13 ? "teen" : "kid");
--- right
`kid`
--- wrong
`teen`
`age >= 13`
--- why
`condition ? if true : if false`. 9 >= 13 is false.
```

## Arrow functions

An **arrow function** is a shorter way to write a function. These three do exactly the same thing:

```js run
function add(a, b) {
  return a + b;
}

const add2 = (a, b) => {
  return a + b;
};

const add3 = (a, b) => a + b; // the shortest form

console.log(add(2, 3), add2(2, 3), add3(2, 3)); // 5 5 5
```

The rules:

| Situation | Write it like |
| --- | --- |
| One line that gives back a value | `(a, b) => a + b` (no braces, no `return`) |
| Several lines | `(a, b) => { ... return x; }` (braces **need** `return`) |
| Exactly one input | `n => n * 2` (brackets optional) |
| No inputs | `() => "hi"` |

Arrow functions are stored in a variable, so use them **after** the line that creates them. You'll use them a lot in Topic 12.

```try
--- title
Arrow double
--- steps
1. Create an arrow function `double` that takes `n` and returns `n * 2`, in one line.
2. Print `double(7)`.
--- starter

--- tests
test("double(7) is 14", () => expect(double(7)).toBe(14));
test("double(0) is 0", () => expect(double(0)).toBe(0));
test("You used an arrow =>", () => check(source().includes("=>"), "Write const double = n => n * 2;"));
--- hint
`const double = n => n * 2;`
--- solution
const double = n => n * 2;
console.log(double(7));
```

```quiz
--- kind
output
--- question
What does this print?
--- code
const sayHi = (name) => `Hi ${name}`;
console.log(sayHi("Leo"));
--- right
`Hi Leo`
--- wrong
`Hi name`
`undefined`
```

## Spread `...`

Three dots **spread** an array out into its items. Use it to copy arrays or join them together:

```js run
const items = ["Sword", "Shield"];
const bag = [...items, "Potion"];
console.log(bag); // ["Sword", "Shield", "Potion"]

const a = [1, 2];
const b = [3, 4];
console.log([...a, ...b]); // [1, 2, 3, 4]

const copy = [...items];
copy.push("Map");
console.log(items.length, copy.length); // 2 3: the original didn't change
```

Spread works with objects too: it copies all the properties, and you can change some on the way:

```js run
const settings = { sound: true, level: "easy" };
const hard = { ...settings, level: "hard" };
console.log(hard); // { sound: true, level: "hard" }
```

Here's the card's whole example, using four shortcuts at once:

```js run
const items = ["Sword", "Shield"];
const bag = [...items, "Potion"];
const coins = 15;
const msg = coins >= 10 ? "Rich!" : "Save up!";
console.log(`Status: ${msg}`); // Status: Rich!
console.log(bag.length);       // 3
const add = (a, b) => a + b;
console.log(add(2, 3));        // 5
```

```try
--- title
Merge the teams
--- steps
1. Create `red` holding `"Ana"` and `"Ben"`, and `blue` holding `"Cleo"`.
2. Create `everyone` using spread to join `red` and `blue`, then `"Coach"` at the end.
3. Print `everyone`.
--- starter

--- tests
test("everyone is Ana, Ben, Cleo, Coach", () => expect(everyone).toEqual(["Ana", "Ben", "Cleo", "Coach"]));
test("You used spread ...", () => check(source().includes("..."), "Use [...red, ...blue, \"Coach\"]"));
--- hint
`const everyone = [...red, ...blue, "Coach"];`
--- solution
const red = ["Ana", "Ben"];
const blue = ["Cleo"];
const everyone = [...red, ...blue, "Coach"];
console.log(everyone);
```

```quiz
--- kind
output
--- question
What does this print?
--- code
let a = [1, 2];
let b = [...a, 3];
console.log(b);
--- right
`[1, 2, 3]`
--- wrong
`[[1, 2], 3]`
`[1, 2]`
--- why
`...a` spreads the items of `a` into the new array.
```

## Rest parameters

The same three dots in a function's inputs do the opposite: they **collect** any number of inputs into an array. This is called a **rest parameter**:

```js run
const total = (...numbers) => {
  let sum = 0;
  for (const n of numbers) {
    sum += n;
  }
  return sum;
};

console.log(total(1, 2));        // 3
console.log(total(5, 10, 15, 20)); // 50
```

```quiz
--- kind
output
--- question
What does this print?
--- code
function count(...things) {
  return things.length;
}
console.log(count("a", "b", "c"));
--- right
`3`
--- wrong
`1`
`a`
--- why
`...things` collects all the inputs into one array.
```

```quiz
--- kind
choice
--- question
What is `nums` inside `function sum(...nums)` when you call `sum(4, 5)`?
--- right
The array `[4, 5]`
--- wrong
The number 9
Only the number 4
```

## Safe reading: `?.` and `??`

Reading a property from something that doesn't exist causes an error. **Optional chaining** `?.` stops safely and gives `undefined` instead:

```js run
const player = { name: "Kim" };
console.log(player.pet?.name); // undefined, no error
// console.log(player.pet.name); would crash: pet is undefined
```

The **nullish** operator `??` gives a backup value when something is `undefined` or `null`:

```js run
const player = { name: "Kim" };
console.log(player.nickname ?? "No nickname"); // No nickname
console.log(player.name ?? "No name");         // Kim
```

```quiz
--- kind
output
--- question
What does this print?
--- code
let user = { name: "Ana" };
console.log(user.pet?.name, user.age ?? 10);
--- right
`undefined 10`
--- wrong
An error
`null 10`
--- why
`?.` stops safely when `pet` is missing. `??` gives a backup when the value is null or undefined.
```

```quiz
--- kind
output
--- question
What does this print?
--- code
let lives = 0;
console.log(lives ?? 3, lives || 3);
--- right
`0 3`
--- wrong
`3 3`
`0 0`
--- why
`??` only replaces null and undefined. `||` replaces anything falsy, including 0.
```

## Common mistakes

**1. Quotes instead of backticks.** `"Hi ${name}"` prints `${name}` literally. Use `` `Hi ${name}` ``.

**2. Braces without `return`.** `const add = (a, b) => { a + b };` gives `undefined`. Remove the braces or add `return`.

**3. Using an arrow function before creating it.** Unlike `function` declarations, it only exists after its line runs.

**4. Forgetting spread makes a copy.** `const copy = list;` doesn't copy: both names point to the same array. Use `[...list]`.

**5. Long ternaries.** If you need `? :` inside another `? :`, switch to `if / else`.

```quiz
--- kind
choice
--- question
Why does this print `${name}` instead of the name?
--- code
console.log("Hello ${name}");
--- right
It uses quotes instead of backticks
--- wrong
`name` is a reserved word
`${}` only works with numbers
```

## Recap

- Template literals: `` `Hi ${name}` `` with backticks.
- Ternary: `condition ? a : b` picks one of two values.
- Arrow functions: `(a, b) => a + b`. Braces need `return`.
- Spread `...` copies and joins arrays and objects; rest `...` collects inputs.
- `?.` reads safely; `??` gives a backup value.

```exercise
--- title
Template greeting
--- case
A dog-training app praises the dog by name. Store `"Milo"` in `pet`, then print `` `Good boy, Milo!` `` using a template literal with `${pet}` in it.
--- steps
1. Create `pet` holding `"Milo"`.
2. Print `` `Good boy, Milo!` `` using a template literal with `${pet}`.
--- starter

--- tests
test('The console prints "Good boy, Milo!"', () => expect(logged()).toEqual(["Good boy, Milo!"]));
test("You used ${pet}", () => check(source().includes("${pet}"), "Put ${pet} inside backticks."));
--- hint
`` console.log(`Good boy, ${pet}!`); ``
--- solution
const pet = "Milo";
console.log(`Good boy, ${pet}!`);
```

```exercise
--- title
Fix the quotes
--- case
A scoreboard shows `Score: ${score}` instead of the real number, because of the kind of quotes used. Fix it so the console shows `Score: 90`.
--- prompt
This prints `Score: ${score}` instead of the number.
--- steps
1. Fix it so it prints `Score: 90`.
--- starter
const score = 90;
console.log("Score: ${score}");
--- tests
test('The console prints "Score: 90"', () => expect(logged()).toEqual(["Score: 90"]));
--- hint
`${ }` only works inside backticks, not double quotes.
--- solution
const score = 90;
console.log(`Score: ${score}`);
```

```exercise
--- title
Maths inside
--- case
A fruit counter knows you have `4` `apples` and `5` `pears`. Print `` `I have 9 fruits` ``, but let JavaScript work out the 9 inside `${ }`.
--- steps
1. Create `apples` holding `4` and `pears` holding `5`.
2. Print `` `I have 9 fruits` ``, working out 9 inside `${ }`.
--- starter

--- tests
test('The console prints "I have 9 fruits"', () => expect(logged()).toEqual(["I have 9 fruits"]));
test("You added inside ${}", () => check(/\$\{\s*apples\s*\+\s*pears\s*\}/.test(source()), "Write ${apples + pears}"));
--- hint
`` `I have ${apples + pears} fruits` ``
--- solution
const apples = 4;
const pears = 5;
console.log(`I have ${apples + pears} fruits`);
```

```exercise
--- title
Even or odd, one line
--- case
A number game labels numbers in one short line. Store `8` in `n`, and make `kind` with a ternary: `"even"` if `n % 2 === 0`, otherwise `"odd"`. Print `kind`.
--- steps
1. Create `n` holding `8`.
2. Create `kind` with a ternary: `"even"` if `n % 2 === 0`, otherwise `"odd"`.
3. Print `kind`.
--- starter

--- tests
test('kind is "even"', () => expect(kind).toBe("even"));
test("You used a ternary", () => check(/\?[^:]*:/.test(source()), "Use ... ? \"even\" : \"odd\""));
--- hint
`const kind = n % 2 === 0 ? "even" : "odd";`
--- solution
const n = 8;
const kind = n % 2 === 0 ? "even" : "odd";
console.log(kind);
```

```exercise
--- title
Rewrite as an arrow
--- case
Your team now writes functions the modern way. Rewrite `square` as a one-line arrow function (`=>`) with the same name: it still takes `n` and returns `n * n`.
--- prompt
Rewrite this function as a one-line arrow function with the same name.
--- steps
1. `square` should still take `n` and return `n * n`.
--- starter
function square(n) {
  return n * n;
}
console.log(square(6));
--- tests
test("square(6) is 36", () => expect(square(6)).toBe(36));
test("You used an arrow function", () => check(source().includes("=>") && !source().includes("function"), "Write const square = n => n * n;"));
--- hint
`const square = n => n * n;`
--- solution
const square = n => n * n;
console.log(square(6));
```

```exercise
--- title
Fix the arrow
--- case
This arrow function should work out an area, but `area(3, 4)` gives back `undefined`. Look at the curly braces. Fix it so `area(3, 4)` gives `12`.
--- prompt
This arrow function gives back `undefined` instead of the area.
--- steps
1. Fix it so `area(3, 4)` gives `12`.
--- starter
const area = (w, h) => { w * h };
console.log(area(3, 4));
--- tests
test("area(3, 4) is 12", () => expect(area(3, 4)).toBe(12));
--- hint
Braces need `return`. Either add `return`, or remove the braces.
--- solution
const area = (w, h) => w * h;
console.log(area(3, 4));
```

```exercise
--- title
Copy, then change
--- case
You want to experiment with a list without changing the real one. Make `original` holding `1`, `2` and `3`, make `copy` with spread, and push `4` onto `copy` only. Print `original.length`, then `copy.length`, to prove the original didn't change.
--- steps
1. Create `original` holding `1`, `2` and `3`.
2. Create `copy` using spread.
3. Push `4` onto `copy`.
4. Print `original.length`, then `copy.length`.
--- starter

--- tests
test("The console prints 3, then 4", () => expect(logged()).toEqual(["3", "4"]));
test("original is unchanged", () => expect(original).toEqual([1, 2, 3]));
--- hint
`const copy = [...original];`
--- solution
const original = [1, 2, 3];
const copy = [...original];
copy.push(4);
console.log(original.length);
console.log(copy.length);
```

```exercise
--- title
Upgrade the hero
--- case
A game gives a hero a power-up without changing the saved hero. `hero` has `name` `"Zed"` and `power` `10`. Make `superHero` as a spread copy of `hero` but with `power` `99`. Print `superHero.power`, then `hero.power`.
--- steps
1. Create `hero` with `name` `"Zed"` and `power` `10`.
2. Create `superHero`: a copy of `hero` with spread, but with `power` `99`.
3. Print `superHero.power`, then `hero.power`.
--- starter

--- tests
test("superHero has power 99 and keeps the name", () => expect(superHero).toEqual({ name: "Zed", power: 99 }));
test("The console prints 99, then 10", () => expect(logged()).toEqual(["99", "10"]));
--- hint
`const superHero = { ...hero, power: 99 };`
--- solution
const hero = { name: "Zed", power: 10 };
const superHero = { ...hero, power: 99 };
console.log(superHero.power);
console.log(hero.power);
```

```exercise
--- title
Backup name
--- case
A website greets users by nickname, but `user`, with `id` `7`, has no `nickname`. Print `user.nickname`, or `"Guest"` when there isn't one, using `??`.
--- steps
1. Create `user` with `id` `7` and no `nickname`.
2. Print `user.nickname`, or `"Guest"` if there isn't one, using `??`.
--- starter

--- tests
test("The console prints Guest", () => expect(logged()).toEqual(["Guest"]));
test("You used ??", () => check(source().includes("??"), "Use user.nickname ?? \"Guest\""));
--- hint
`console.log(user.nickname ?? "Guest");`
--- solution
const user = { id: 7 };
console.log(user.nickname ?? "Guest");
```

```exercise
--- title
Challenge: make it modern
--- case
Your team lead asks you to modernise some old code without changing what it prints (the same two lines). `fullName` should become a one-line arrow function (`=>`) that uses a template literal, the `if / else` should become a ternary, and `all` should be made with spread instead of the loop.
--- prompt
Rewrite this old-style code the modern way. It must print the same two lines.
--- steps
1. Turn `fullName` into a one-line arrow function that uses a template literal.
2. Turn the `if / else` into a ternary.
3. Make `all` with spread instead of the loop.
--- starter
function fullName(first, last) {
  return first + " " + last;
}
const score = 70;
let result;
if (score >= 50) {
  result = "pass";
} else {
  result = "fail";
}
const extra = ["c", "d"];
const all = ["a", "b"];
for (let i = 0; i < extra.length; i++) {
  all.push(extra[i]);
}
console.log(fullName("Ada", "Lovelace") + ": " + result);
console.log(all);
--- tests
test("It prints the same two lines", () => expect(logged()).toEqual(["Ada Lovelace: pass", "[\"a\", \"b\", \"c\", \"d\"]"]));
test("fullName is an arrow function with a template literal", () => check(!source().includes("function") && source().includes("=>") && source().includes("`"), "Write const fullName = (first, last) => `${first} ${last}`;"));
test("You used a ternary and spread", () => check(/\?[^:]*:/.test(source()) && source().includes("..."), "Use score >= 50 ? ... : ... and [\"a\", \"b\", ...extra]"));
test("No loop or if left", () => check(!/\bfor\s*\(|\bif\s*\(/.test(source()), "Remove the for loop and the if."));
--- hint
`` const fullName = (first, last) => `${first} ${last}`; `` and `const all = ["a", "b", ...extra];`
--- solution
const fullName = (first, last) => `${first} ${last}`;
const score = 70;
const result = score >= 50 ? "pass" : "fail";
const extra = ["c", "d"];
const all = ["a", "b", ...extra];
console.log(fullName("Ada", "Lovelace") + ": " + result);
console.log(all);
```
