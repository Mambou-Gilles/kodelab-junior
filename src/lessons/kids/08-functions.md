---
number: 8
title: Functions
tagline: Write it once, use it again and again.
status: full
minutes: 15
---

A **function** is like a recipe. You write it once and give it a name. Then you can use it whenever you want, just by saying its name.

## Make a recipe, then use it

Two steps:

1. **Make** the function: `function`, a name, `()`, and the code inside `{ }`.
2. **Call** it: write its name with `()`.

```js run
function sayHi() {
  console.log("Hi there!");
}

sayHi();
sayHi();
```

Making a function doesn't run it. It only runs when you **call** it.

```try
--- title
Make a cheer
--- steps
1. Make a function called `cheer` that shows `Go team!`
2. Call `cheer()` **two** times.
--- starter
function cheer() {

}

--- tests
test("cheer is a function", () => expect(typeof cheer).toBe("function"));
test('"Go team!" shows two times', () => expect(logged().filter((l) => l === "Go team!").length).toBe(2));
--- hint
Inside the `{ }`: `console.log("Go team!");` Then below: `cheer();` two times.
--- solution
function cheer() {
  console.log("Go team!");
}

cheer();
cheer();
```

```quiz
--- kind
output
--- question
What does this show?
--- code
function wave() {
  console.log("👋");
}
wave();
wave();
--- right
`👋` then `👋`
--- wrong
`👋`
Nothing
```

## Give it an input

You can send a value **into** a function. Put a name inside the `()`. This is called a **parameter**.

```js run
function sayHello(name) {
  console.log("Hello " + name + "!");
}

sayHello("Alex");
sayHello("Leo");
```

Each time, `name` holds the value you sent in.

```try
--- title
Say goodbye
--- steps
1. Finish `sayBye` so it shows `Bye ` + the name + `!`
2. `sayBye("Sam")` should show `Bye Sam!`
--- starter
function sayBye(name) {

}

sayBye("Sam");
--- tests
test('sayBye("Sam") shows "Bye Sam!"', () => expect(logged()).toContain("Bye Sam!"));
test('It works for other names: sayBye("Zoe") shows "Bye Zoe!"', () => { sayBye("Zoe"); expect(logged()).toContain("Bye Zoe!"); });
--- hint
`console.log("Bye " + name + "!");`
--- solution
function sayBye(name) {
  console.log("Bye " + name + "!");
}

sayBye("Sam");
```

```quiz
--- kind
output
--- question
What does this show?
--- code
function hello(name) {
  console.log("Hello " + name);
}
hello("Zoe");
--- right
`Hello Zoe`
--- wrong
`Hello name`
`Hello`
```

## Get an answer back: `return`

```video
--- src
functions.mp4
--- title
What happens when you call a function?
--- length
1 min 23 s
```

`return` sends an answer **back** from the function. Then you can use it.

```js run
function add(a, b) {
  return a + b;
}

const answer = add(5, 3);
console.log(answer);
```

`add(5, 3)` turns into the answer, `8`.

**`console.log` vs `return`:** `console.log` only **shows** a value. `return` **gives it back** so your code can use it.

```try
--- title
Triple it
--- steps
1. Finish `triple` so it **returns** the number times 3.
2. `triple(2)` should give back `6`.
--- starter
function triple(n) {

}

console.log(triple(2));
--- tests
test("triple(2) gives back 6", () => expect(triple(2)).toBe(6));
test("triple(10) gives back 30", () => expect(triple(10)).toBe(30));
--- hint
`return n * 3;`
--- solution
function triple(n) {
  return n * 3;
}

console.log(triple(2));
```

```quiz
--- kind
output
--- question
What does this show?
--- code
function addTen(n) {
  return n + 10;
}
console.log(addTen(5));
--- right
`15`
--- wrong
`5`
`510`
```

## What you learned

- A **function** is a recipe with a name.
- Call it with its name and `()`.
- **Parameters** send values in.
- `return` sends an answer back.

```exercise
--- title
Welcome!
--- case
Make a greeting you can use again and again: a function called `welcome` that **returns** `"Welcome to Kodelab!"`.
--- steps
1. Make a function called `welcome`.
2. It should **return** `"Welcome to Kodelab!"`
--- starter
function welcome() {

}

--- tests
test('welcome() gives back "Welcome to Kodelab!"', () => expect(welcome()).toBe("Welcome to Kodelab!"));
--- hint
`return "Welcome to Kodelab!";`
--- solution
function welcome() {
  return "Welcome to Kodelab!";
}
```

```exercise
--- title
Double it
--- case
A recipe needs double. Finish `double` so it gives back the number times 2: `double(4)` gives `8`.
--- steps
1. Finish `double` so it returns the number times 2.
2. `double(4)` gives back `8`.
--- starter
function double(n) {

}

--- tests
test("double(4) gives back 8", () => expect(double(4)).toBe(8));
test("double(10) gives back 20", () => expect(double(10)).toBe(20));
--- hint
`return n * 2;`
--- solution
function double(n) {
  return n * 2;
}
```

```exercise
--- title
Hello, friend
--- case
Say hello to anyone! Finish `greet` so `greet("Alex")` gives back `"Hello, Alex!"`.
--- steps
1. Finish `greet` so it returns `"Hello, "` + the name + `"!"`
2. `greet("Alex")` gives back `"Hello, Alex!"`
--- starter
function greet(name) {

}

--- tests
test('greet("Alex") gives back "Hello, Alex!"', () => expect(greet("Alex")).toBe("Hello, Alex!"));
test('greet("Sam") gives back "Hello, Sam!"', () => expect(greet("Sam")).toBe("Hello, Sam!"));
--- hint
`return "Hello, " + name + "!";`
--- solution
function greet(name) {
  return "Hello, " + name + "!";
}
```

```exercise
--- title
Rectangle area
--- case
How big is a carpet? Finish `area` so it gives back `width` times `height`: `area(3, 4)` gives `12`.
--- steps
1. Finish `area` so it returns `width` times `height`.
2. `area(3, 4)` gives back `12`.
--- starter
function area(width, height) {

}

--- tests
test("area(3, 4) gives back 12", () => expect(area(3, 4)).toBe(12));
test("area(5, 5) gives back 25", () => expect(area(5, 5)).toBe(25));
--- hint
`return width * height;`
--- solution
function area(width, height) {
  return width * height;
}
```

```exercise
--- title
Fix it: show or give back?
--- case
`square` only **shows** its answer, so `result` stays empty. Change one line so it **gives back** the answer, and the console shows `16`.
--- steps
1. `square` only **shows** the answer, so `result` is empty.
2. Change one line so it **returns** the answer.
3. The console should show `16`.
--- starter
function square(n) {
  console.log(n * n);
}

const result = square(4);
--- tests
test("square(4) gives back 16", () => expect(square(4)).toBe(16));
--- hint
Change `console.log(n * n);` to `return n * n;`
--- solution
function square(n) {
  return n * n;
}

const result = square(4);
console.log(result);
```

```exercise
--- title
Challenge: even or odd?
--- case
Even or odd? Finish `isEven` so it gives back `true` for even numbers and `false` for odd ones.
--- steps
1. Finish `isEven` so it returns `true` for even numbers and `false` for odd ones.
2. Remember `%` from Topic 4: an even number `% 2` is `0`.
--- starter
function isEven(n) {

}

--- tests
test("isEven(4) gives true", () => expect(isEven(4)).toBe(true));
test("isEven(7) gives false", () => expect(isEven(7)).toBe(false));
test("isEven(0) gives true", () => expect(isEven(0)).toBe(true));
--- hint
`return n % 2 === 0;` (`===` checks if two things are the same.)
--- solution
function isEven(n) {
  return n % 2 === 0;
}
```
