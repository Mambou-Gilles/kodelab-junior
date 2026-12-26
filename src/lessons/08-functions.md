---
number: 8
title: Functions
tagline: Write a piece of code once, give it a name, and use it whenever you need it.
status: full
minutes: 45
---

The card shows the three big ideas: a function is a reusable block of code, it can take **inputs** (parameters), and it can hand back an **output** (`return`). This lesson goes deeper on each one, shows the mistakes almost every beginner makes, and gives you plenty of chances to write functions yourself.

**How this lesson works:**

- **Examples** show finished code. Read them, then press **Run example** to see what they print.
- **Practice** comes after each lesson: a few quick questions, then **Your turn** boxes. Type your own version and press **Check** to find out if it's right. If you're stuck, press **Hint**. The solution unlocks after 5 tries.
- Press **Maximise** on any Your turn box to work full screen, with the steps on the left and your code on the right. Forgot something? Press **Back to Learn** to read the lesson again.

## Why functions exist

Imagine you're making a game and you need to greet the player in five different places: on the start screen, after each level, and when they win. Without functions you would copy the same lines five times. Then, if you want to change the greeting, you have to find and fix all five copies, and it's easy to miss one.

A function solves this. You write the code **once**, give it a **name**, and then run it anywhere just by using that name. It works like a recipe card: you write the recipe once, and every time you want the dish, you follow the card.

Functions also make code easier to read. A line like `calculateScore()` tells you what it does, even before you look inside.

```quiz
--- kind
choice
--- question
Why do programmers use functions?
--- right
To name a job once and use it many times
--- wrong
To make the code longer
To stop code from running ever
--- why
A function is a reusable recipe: write it once, call it whenever you need it.
```

```quiz
--- kind
choice
--- question
You copy the same 5 lines in 3 places. What should you do?
--- right
Put them in a function and call it 3 times
--- wrong
Copy them a fourth time to be safe
Put them in a comment
```

## Making and calling a function

Using a function takes two steps:

1. **Define it** (also called *declaring* it): write the recipe.
2. **Call it**: tell JavaScript to follow the recipe now.

```js run
function sayHi() {
  console.log("Hi there!");
}

sayHi();
sayHi();
```

Here is what each part means:

| Part | What it does |
| --- | --- |
| `function` | Tells JavaScript "I'm making a function." |
| `sayHi` | The function's name. Use camelCase, just like variables. |
| `()` | Where the inputs go. This one has none, so it's empty. |
| `{ ... }` | The body: the code that runs each time the function is called. |
| `sayHi();` | The **call**. The name plus `()` means "run it now." |

Defining a function only saves the recipe. Nothing happens until you call it. If you deleted the two `sayHi();` lines, nothing would print at all.

```try
--- title
Make a cheer function
--- steps
1. Create a function called `cheer`.
2. Inside it, print `"Go team!"` with `console.log`.
3. Below the function, call `cheer()` **two times**.
--- starter
// Write your function here


// Call it twice here

--- tests
test("cheer is a function", () => expect(typeof cheer).toBe("function"));
test('"Go team!" is printed exactly twice', () => expect(logged().filter((l) => l === "Go team!").length).toBe(2));
--- hint
Copy the shape of the `sayHi` example in Learn: `function cheer() { ... }`. Then write `cheer();` on two separate lines underneath.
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
What does this print?
--- code
function cheer() {
  console.log("Go!");
}
cheer();
cheer();
--- right
`Go!` then `Go!`
--- wrong
`Go!`
Nothing
--- why
The function runs each time it is called.
```

## Parameters: giving a function inputs

A function that does exactly the same thing every time is useful, but a function that can work with **different values** is much more powerful. You give a function inputs by putting **parameters** inside the `()`.

```js run
function sayHello(name) {
  console.log("Hello " + name + "!");
}

sayHello("Alex");
sayHello("Leo");
```

`name` is a parameter: a variable that only exists inside the function. When you call `sayHello("Alex")`, the value `"Alex"` (called an **argument**) gets put into `name` for that run.

- **Parameter**: the name in the definition, like an empty labelled box: `function sayHello(name)`
- **Argument**: the real value you send when you call it: `sayHello("Alex")`

```try
--- title
Say goodbye to anyone
--- steps
1. Create a function called `sayBye` with one parameter called `name`.
2. Make it print `"Bye "` + the name + `"!"`. For example, `sayBye("Sam")` prints `Bye Sam!`
3. Call `sayBye("Sam")` below the function.
--- starter
function sayBye(name) {
  // print the goodbye message here
}

// call it with "Sam"

--- tests
test('sayBye("Sam") prints "Bye Sam!"', () => expect(logged()).toContain("Bye Sam!"));
test('It works for other names too: sayBye("Zoe") prints "Bye Zoe!"', () => { sayBye("Zoe"); expect(logged()).toContain("Bye Zoe!"); });
--- hint
Inside the function: `console.log("Bye " + name + "!");` Watch the space after `Bye`.
--- solution
function sayBye(name) {
  console.log("Bye " + name + "!");
}

sayBye("Sam");
```

### More than one input

Separate parameters with commas. The **order matters**: the first argument goes into the first parameter, the second into the second, and so on.

```js run
function introduce(name, age) {
  console.log(name + " is " + age + " years old.");
}

introduce("Alex", 12);
introduce(12, "Alex"); // Oops: the arguments are in the wrong order
```

### When an argument is missing

If you call a function without giving it a value for a parameter, that parameter is `undefined`. You can choose a **default value** with `=` so the function still works:

```js run
function greet(name = "friend") {
  console.log("Hello " + name + "!");
}

greet("Mia");
greet(); // No argument, so name uses the default "friend"
```

```try
--- title
Order food, with a default
--- steps
1. Finish the function `order` so its parameter `item` has the default value `"pizza"`.
2. Make it print `"One "` + item + `", please!"`.
3. `order()` should print `One pizza, please!` and `order("salad")` should print `One salad, please!`
--- starter
function order(item) {
  // print the order here
}

order();
order("salad");
--- tests
test('order() prints "One pizza, please!"', () => expect(logged()).toContain("One pizza, please!"));
test('order("salad") prints "One salad, please!"', () => expect(logged()).toContain("One salad, please!"));
test('order("soup") prints "One soup, please!"', () => { order("soup"); expect(logged()).toContain("One soup, please!"); });
--- hint
Change the first line to `function order(item = "pizza") {`. Then inside: `console.log("One " + item + ", please!");`
--- solution
function order(item = "pizza") {
  console.log("One " + item + ", please!");
}

order();
order("salad");
```

```quiz
--- kind
output
--- question
What does this print?
--- code
function greet(name) {
  console.log("Hi " + name);
}
greet("Ana");
--- right
`Hi Ana`
--- wrong
`Hi name`
`Hi`
--- why
The value "Ana" goes into the parameter `name`.
```

## `return`: getting an answer back

```video
--- src
functions.mp4
--- title
What happens when you call a function?
--- length
1 min 23 s
```

So far our functions have only *printed* things. Often you want a function to work something out and **give the answer back** so the rest of your code can use it. That's what `return` does.

```js run
function add(a, b) {
  return a + b;
}

const result = add(5, 3);
console.log(result);

console.log(add(10, 20) * 2);
```

When JavaScript reaches `return a + b`, the call `add(5, 3)` is **replaced by the answer**, `8`. That's why you can store it in a variable or even do more maths with it, like `add(10, 20) * 2`.

```try
--- title
Triple it
--- steps
1. Create a function called `triple` with one parameter, `n`.
2. **Return** `n` multiplied by 3. Don't print it, return it.
3. `triple(2)` should give back `6`.
--- starter
function triple(n) {

}

console.log(triple(2));
--- tests
test("triple(2) gives back 6", () => expect(triple(2)).toBe(6));
test("triple(10) gives back 30", () => expect(triple(10)).toBe(30));
test("triple(0) gives back 0", () => expect(triple(0)).toBe(0));
--- hint
One line inside the function: `return n * 3;`
--- solution
function triple(n) {
  return n * 3;
}

console.log(triple(2));
```

### `console.log` is not the same as `return`

This is the most common confusion with functions, so it's worth seeing side by side.

- `console.log` **shows** a value on the screen for *you* to read. The rest of the program can't use it.
- `return` **hands the value back** to the code that called the function, so the program can use it.

```js run
function addAndLog(a, b) {
  console.log(a + b);
}

function addAndReturn(a, b) {
  return a + b;
}

const x = addAndLog(2, 3);
const y = addAndReturn(2, 3);

console.log("x is", x);
console.log("y is", y);
```

The first `5` you see is printed *inside* `addAndLog`, but the function gives nothing back, so `x` is `undefined`. `addAndReturn` gives back `5`, so `y` holds it.

> **Rule of thumb:** if you want to *use* the answer later, `return` it. Use `console.log` to look at values while you're testing.

```try
--- title
Fix the bug: log or return?
--- prompt
This code is meant to print `result is 16`, but it prints `result is undefined`. Run it first to see the problem.
--- steps
1. Press **Run** and look at the console.
2. Change one line inside `square` so the function **gives back** the answer instead of printing it.
3. Press **Check**.
--- starter
function square(n) {
  console.log(n * n);
}

const result = square(4);
console.log("result is", result);
--- tests
test("square(4) gives back 16", () => expect(square(4)).toBe(16));
test("square(5) gives back 25", () => expect(square(5)).toBe(25));
--- hint
Replace `console.log(n * n);` with `return n * n;`
--- solution
function square(n) {
  return n * n;
}

const result = square(4);
console.log("result is", result);
```

### `return` ends the function

As soon as a function reaches `return`, it stops and leaves. Any code after it never runs. This is handy for making choices:

```js run
function checkAge(age) {
  if (age >= 13) {
    return "You can join the club!";
  }
  return "Come back when you're 13.";
  console.log("This line never runs");
}

console.log(checkAge(15));
console.log(checkAge(9));
```

```try
--- title
Can they drive?
--- steps
1. Create a function called `canDrive` with one parameter, `age`.
2. If `age` is 18 or more, return `"Yes"`.
3. Otherwise, return `"Not yet"`.
--- starter
function canDrive(age) {

}

console.log(canDrive(20));
console.log(canDrive(15));
--- tests
test('canDrive(20) gives back "Yes"', () => expect(canDrive(20)).toBe("Yes"));
test('canDrive(18) gives back "Yes"', () => expect(canDrive(18)).toBe("Yes"));
test('canDrive(15) gives back "Not yet"', () => expect(canDrive(15)).toBe("Not yet"));
--- hint
Follow the `checkAge` example in Learn: an `if (age >= 18)` that returns `"Yes"`, then a second `return "Not yet";` after it.
--- solution
function canDrive(age) {
  if (age >= 18) {
    return "Yes";
  }
  return "Not yet";
}
```

```quiz
--- kind
output
--- question
What does this print?
--- code
function double(n) {
  return n * 2;
}
console.log(double(4) + 1);
--- right
`9`
--- wrong
`10`
`8`
--- why
`double(4)` gives back 8, then 8 + 1 is 9.
```

## Functions working together

Because a function call turns into its answer, you can use one function inside another. Big programs are built exactly like this: lots of small functions, each doing one job well.

```js run
function double(n) {
  return n * 2;
}

function addTax(price) {
  return price + price * 0.15;
}

function finalPrice(price) {
  const doubled = double(price);
  return addTax(doubled);
}

console.log(finalPrice(10)); // 10 doubled is 20, plus 15% tax is 23
```

```try
--- title
Build on another function
--- steps
1. `double` is already written for you. Don't change it.
2. Create a function called `quadruple` with one parameter, `n`.
3. Inside it, use `double` **twice** to get four times the number, and return the result.
--- starter
function double(n) {
  return n * 2;
}

// write quadruple here


console.log(quadruple(3)); // should be 12
--- tests
test("quadruple(3) gives back 12", () => expect(quadruple(3)).toBe(12));
test("quadruple(5) gives back 20", () => expect(quadruple(5)).toBe(20));
--- hint
Doubling something twice is the same as `double(double(n))`. Return that.
--- solution
function double(n) {
  return n * 2;
}

function quadruple(n) {
  return double(double(n));
}

console.log(quadruple(3));
```

```quiz
--- kind
output
--- question
What does this print?
--- code
function add(a, b) { return a + b; }
function square(n) { return n * n; }
console.log(square(add(1, 2)));
--- right
`9`
--- wrong
`5`
`6`
--- why
`add(1, 2)` is 3, and `square(3)` is 9.
```

## Scope: what stays inside a function

Variables created **inside** a function belong to that function. The outside world can't see them. This is called **scope**, and it's a good thing: it means two functions can both have a variable called `total` without getting mixed up.

```js run
function makeSecret() {
  const secret = "pizza";
  console.log("Inside the function:", secret);
}

makeSecret();
console.log("Outside the function:", secret);
```

The last line causes an error because `secret` only exists inside `makeSecret`. Read the red message: it says exactly which name JavaScript couldn't find.

It doesn't work the other way round: a function **can** read variables created outside it.

```js run
const gameName = "Space Quest";

function showTitle() {
  console.log("Welcome to " + gameName);
}

showTitle();
```

If you need a value from inside a function, the right way to get it out is `return`.

```try
--- title
Get the value out
--- prompt
`makePetName` creates a pet name, but the name is stuck inside the function, so this code prints `undefined`.
--- steps
1. Add one line to `makePetName` so it gives back `petName`.
2. Run it: the console should now print `Kodi`.
--- starter
function makePetName() {
  const petName = "Kodi";
}

console.log(makePetName());
--- tests
test('makePetName() gives back "Kodi"', () => expect(makePetName()).toBe("Kodi"));
--- hint
After the `const` line, add `return petName;`
--- solution
function makePetName() {
  const petName = "Kodi";
  return petName;
}

console.log(makePetName());
```

```quiz
--- kind
choice
--- question
What happens here?
--- code
function makeSecret() {
  let secret = 42;
}
makeSecret();
console.log(secret);
--- right
An error: `secret` only exists inside the function
--- wrong
It prints `42`
It prints `undefined`
--- why
Variables made inside a function stay inside it.
```

## Another way to write a function

You can also create a function and store it in a variable. This is called a **function expression**. It works the same way when you call it:

```js run
const square = function (n) {
  return n * n;
};

console.log(square(4));
console.log(square(9));
```

You'll see this style a lot in real code. In Topic 11 you'll meet an even shorter version, the **arrow function**: `const square = (n) => n * n;`

```try
--- title
Write a function expression
--- steps
1. Finish the function expression stored in `cube`.
2. It should return `n` times `n` times `n`.
3. `cube(2)` gives back `8`.
--- starter
const cube = function (n) {

};

console.log(cube(2));
--- tests
test("cube(2) gives back 8", () => expect(cube(2)).toBe(8));
test("cube(3) gives back 27", () => expect(cube(3)).toBe(27));
--- hint
Inside the curly braces: `return n * n * n;`
--- solution
const cube = function (n) {
  return n * n * n;
};

console.log(cube(2));
```

```quiz
--- kind
output
--- question
What does this print?
--- code
const triple = (n) => n * 3;
console.log(triple(5));
--- right
`15`
--- wrong
`8`
`n * 3`
--- why
An arrow function with no curly brackets returns its value automatically.
```

## Common mistakes

**1. Forgetting the `()` when calling.** Without brackets you're only talking *about* the function, not running it.

```js run
function cheer() {
  return "Hooray!";
}

console.log(cheer);   // The function itself, not its answer
console.log(cheer()); // Runs it: "Hooray!"
```

**2. Logging instead of returning.** If a function only uses `console.log`, anything that stores its result gets `undefined`. You fixed exactly this bug in "Fix the bug: log or return?".

**3. Putting code after `return`.** It will never run. Move it above the `return`.

**4. Mixing up the order of arguments.** `introduce(12, "Alex")` runs without an error but gives nonsense. Check the order in the definition.

**5. Spelling the name differently.** JavaScript cares about capital letters: `sayhi()` and `sayHi()` are different names.

```js run
function sayHi() {
  console.log("Hi!");
}

sayhi(); // Small "h": JavaScript can't find this name
```

```quiz
--- kind
output
--- question
What does this print?
--- code
function add(a, b) {
  console.log(a + b);
}
let result = add(2, 3);
console.log(result);
--- right
`5` then `undefined`
--- wrong
`5` then `5`
`undefined`
--- why
The function prints 5 but doesn't `return` anything, so `result` is `undefined`.
```

## Recap

- A **function** is a named, reusable block of code. Define it once, call it with `name()` as often as you like.
- **Parameters** are the inputs listed in the definition. **Arguments** are the real values you pass in. Order matters, and `=` sets a default.
- **`return`** hands a value back to the code that called the function, and ends the function straight away.
- `console.log` only shows a value. `return` lets your program use it.
- Variables made inside a function stay inside it (**scope**). Use `return` to get a value out.

Next up is **Topic 9: Arrays**, where you'll store whole lists of things in one variable, and functions will help you work with them.

```exercise
--- title
Welcome message
--- case
Your website needs a reusable greeting. Write a function called `welcome`, with no parameters, that **returns** exactly `"Welcome to Kodelab!"`.
--- prompt
A warm-up: a function with no inputs that gives back a message.
--- steps
1. Create a function called `welcome` with no parameters.
2. Make it **return** the text `"Welcome to Kodelab!"` exactly.
--- starter
function welcome() {

}

console.log(welcome());
--- tests
test("welcome is a function", () => expect(typeof welcome).toBe("function"));
test('welcome() gives back "Welcome to Kodelab!"', () => expect(welcome()).toBe("Welcome to Kodelab!"));
--- hint
One line inside the function: `return "Welcome to Kodelab!";`
--- solution
function welcome() {
  return "Welcome to Kodelab!";
}
```

```exercise
--- title
Double it
--- case
A recipe app doubles amounts. Write a function called `double` with one parameter, `n`, that returns `n` times 2, so `double(4)` gives back `8`.
--- steps
1. Create a function called `double` with one parameter, `n`.
2. Return `n` multiplied by 2.
3. `double(4)` should give back `8`.
--- starter
function double(n) {

}

console.log(double(4));
--- tests
test("double(4) gives back 8", () => expect(double(4)).toBe(8));
test("double(0) gives back 0", () => expect(double(0)).toBe(0));
test("double(-3) gives back -6", () => expect(double(-3)).toBe(-6));
test("double(2.5) gives back 5", () => expect(double(2.5)).toBe(5));
--- hint
Use `return` followed by the calculation. Multiplying uses `*`.
--- solution
function double(n) {
  return n * 2;
}
```

```exercise
--- title
A friendly greeting
--- case
A chat app greets every new user by name. Write a function called `greet` with a parameter `name` that returns a greeting in exactly this format: `greet("Alex")` gives back `"Hello, Alex!"`, comma, space and exclamation mark included.
--- steps
1. Create a function called `greet` with one parameter, `name`.
2. Return a greeting in exactly this format: `greet("Alex")` gives back `"Hello, Alex!"`
3. Watch the comma, the space and the exclamation mark.
--- starter
function greet(name) {

}

console.log(greet("Alex"));
--- tests
test('greet("Alex") gives back "Hello, Alex!"', () => expect(greet("Alex")).toBe("Hello, Alex!"));
test('greet("Sam") gives back "Hello, Sam!"', () => expect(greet("Sam")).toBe("Hello, Sam!"));
--- hint
Join three pieces with `+`: the text `"Hello, "`, the `name`, and `"!"`.
--- solution
function greet(name) {
  return "Hello, " + name + "!";
}
```

```exercise
--- title
Area of a rectangle
--- case
A carpet shop needs the area of rooms. Write a function called `area` with two parameters, `width` and `height`, that returns the width times the height, so `area(3, 4)` gives back `12`.
--- steps
1. Create a function called `area` with two parameters: `width` and `height`.
2. Return the width multiplied by the height.
3. `area(3, 4)` gives back `12`.
--- starter
function area(width, height) {

}

console.log(area(3, 4));
--- tests
test("area(3, 4) gives back 12", () => expect(area(3, 4)).toBe(12));
test("area(10, 2) gives back 20", () => expect(area(10, 2)).toBe(20));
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
Even or odd?
--- case
A game gives a bonus on even turns. Write a function called `isEven` with a parameter `n` that returns `true` when `n` is even and `false` when it's odd: `isEven(4)` gives `true`, `isEven(7)` gives `false`.
--- steps
1. Create a function called `isEven` with one parameter, `n`.
2. Return `true` if `n` is even, or `false` if it's odd.
3. `isEven(4)` gives `true` and `isEven(7)` gives `false`.
--- starter
function isEven(n) {

}

console.log(isEven(4));
console.log(isEven(7));
--- tests
test("isEven(4) gives true", () => expect(isEven(4)).toBe(true));
test("isEven(7) gives false", () => expect(isEven(7)).toBe(false));
test("isEven(0) gives true", () => expect(isEven(0)).toBe(true));
test("isEven(13) gives false", () => expect(isEven(13)).toBe(false));
--- hint
Remember the remainder operator `%` from Topic 4. An even number divided by 2 has nothing left over, so `n % 2` is `0`. A comparison like `n % 2 === 0` is already `true` or `false`, so you can return it directly.
--- solution
function isEven(n) {
  return n % 2 === 0;
}
```

```exercise
--- title
The bigger number
--- case
A sports app compares two scores. Write a function called `bigger` with two parameters, `a` and `b`, that returns whichever is larger (if they're equal, either one is fine).
--- steps
1. Create a function called `bigger` with two parameters, `a` and `b`.
2. Return whichever number is larger.
3. If they are equal, return either one.
--- starter
function bigger(a, b) {

}

console.log(bigger(3, 9));
--- tests
test("bigger(3, 9) gives 9", () => expect(bigger(3, 9)).toBe(9));
test("bigger(10, 2) gives 10", () => expect(bigger(10, 2)).toBe(10));
test("bigger(5, 5) gives 5", () => expect(bigger(5, 5)).toBe(5));
test("bigger(-4, -1) gives -1", () => expect(bigger(-4, -1)).toBe(-1));
--- hint
Use an `if`: if `a` is greater than `b`, return `a`. Otherwise, return `b`.
--- solution
function bigger(a, b) {
  if (a > b) {
    return a;
  }
  return b;
}
```

```exercise
--- title
Describe a pet
--- case
A pet shop writes labels like "Rex is a dog". Write a function called `describePet` with parameters `name` and `animal`, where `animal` is `"cat"` unless told otherwise. It returns the name + `" is a "` + the animal: `describePet("Rex", "dog")` gives `"Rex is a dog"`, and `describePet("Milo")` gives `"Milo is a cat"`.
--- steps
1. Create a function called `describePet` with two parameters: `name` and `animal`.
2. Give `animal` the default value `"cat"`.
3. Return the name + `" is a "` + the animal. So `describePet("Rex", "dog")` gives back `"Rex is a dog"`, and `describePet("Milo")` gives back `"Milo is a cat"`.
--- starter
function describePet(name, animal) {

}

console.log(describePet("Rex", "dog"));
console.log(describePet("Milo"));
--- tests
test('describePet("Rex", "dog") gives "Rex is a dog"', () => expect(describePet("Rex", "dog")).toBe("Rex is a dog"));
test('describePet("Milo") gives "Milo is a cat"', () => expect(describePet("Milo")).toBe("Milo is a cat"));
test('describePet("Nemo", "fish") gives "Nemo is a fish"', () => expect(describePet("Nemo", "fish")).toBe("Nemo is a fish"));
--- hint
The first line becomes `function describePet(name, animal = "cat") {`. Then `return name + " is a " + animal;`
--- solution
function describePet(name, animal = "cat") {
  return name + " is a " + animal;
}
```

```exercise
--- title
Shop total with a discount
--- case
A shop till works out bills. Write a function called `total` with parameters `price`, `quantity` and `discount`, where the discount is `0` when none is given. It returns the price times the quantity, with the discount taken off as a **percentage**: `total(10, 3)` is `30`, and `total(10, 3, 10)` is `27` (10% off 30).
--- steps
1. Create a function called `total` with three parameters: `price`, `quantity` and `discount`.
2. If no discount is given, it should be `0`.
3. Return the price times the quantity, minus the discount as a **percentage**.
4. `total(10, 3)` gives `30`, and `total(10, 3, 10)` gives `27` (10% off 30).
--- starter
function total(price, quantity, discount) {

}

console.log(total(10, 3));
console.log(total(10, 3, 10));
--- tests
test("total(10, 3) gives 30", () => expect(total(10, 3)).toBe(30));
test("total(10, 3, 10) gives 27", () => expect(total(10, 3, 10)).toBe(27));
test("total(5, 4, 50) gives 10", () => expect(total(5, 4, 50)).toBe(10));
test("total(8, 1, 0) gives 8", () => expect(total(8, 1, 0)).toBe(8));
--- hint
Give `discount` a default of `0`. Work out the full price (`price * quantity`), then take away `fullPrice * discount / 100`.
--- solution
function total(price, quantity, discount = 0) {
  const fullPrice = price * quantity;
  return fullPrice - fullPrice * discount / 100;
}
```

```exercise
--- title
Add them all up
--- case
A savings app adds up every amount from 1 to some number. Write a function called `sumTo` with a parameter `n` that uses a loop to add every whole number from 1 to `n` and returns the total: `sumTo(4)` gives back `10`.
--- prompt
This one combines a function with a loop from Topic 7.
--- steps
1. Create a function called `sumTo` with one parameter, `n`.
2. Use a loop to add up every whole number from 1 to `n`.
3. Return the total. `sumTo(4)` gives back `10`, because 1 + 2 + 3 + 4 = 10.
--- starter
function sumTo(n) {
  let total = 0;

  return total;
}

console.log(sumTo(4));
--- tests
test("sumTo(4) gives 10", () => expect(sumTo(4)).toBe(10));
test("sumTo(1) gives 1", () => expect(sumTo(1)).toBe(1));
test("sumTo(10) gives 55", () => expect(sumTo(10)).toBe(55));
test("sumTo(100) gives 5050", () => expect(sumTo(100)).toBe(5050));
--- hint
Use a `for` loop that counts `i` from 1 up to and including `n` (`i <= n`). Inside the loop, add `i` to `total` with `total += i`.
--- solution
function sumTo(n) {
  let total = 0;
  for (let i = 1; i <= n; i++) {
    total += i;
  }
  return total;
}
```

```exercise
--- title
Challenge: the grade calculator
--- case
A school wants its grading rules in one function. Write `grade` with a parameter `score`: it returns `"A"` for 80 or more, `"B"` for 60 or more, `"C"` for 40 or more, and `"Try again"` for anything lower.
--- prompt
The final challenge brings together parameters, `if` and early `return`.
--- steps
1. Create a function called `grade` with one parameter, `score`.
2. Return `"A"` if the score is 80 or more.
3. Return `"B"` if it's 60 or more, and `"C"` if it's 40 or more.
4. Otherwise, return `"Try again"`.
--- starter
function grade(score) {

}

console.log(grade(95));
console.log(grade(50));
--- tests
test('grade(95) gives "A"', () => expect(grade(95)).toBe("A"));
test('grade(80) gives "A"', () => expect(grade(80)).toBe("A"));
test('grade(79) gives "B"', () => expect(grade(79)).toBe("B"));
test('grade(60) gives "B"', () => expect(grade(60)).toBe("B"));
test('grade(45) gives "C"', () => expect(grade(45)).toBe("C"));
test('grade(12) gives "Try again"', () => expect(grade(12)).toBe("Try again"));
--- hint
Check from the top down: `if (score >= 80) return "A";` then the same for 60 and 40. Because `return` ends the function, each check only runs if the ones above it failed. The last line returns `"Try again"`.
--- solution
function grade(score) {
  if (score >= 80) {
    return "A";
  }
  if (score >= 60) {
    return "B";
  }
  if (score >= 40) {
    return "C";
  }
  return "Try again";
}
```
