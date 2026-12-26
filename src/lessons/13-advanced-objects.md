---
number: 13
title: Advanced Objects
tagline: Objects that can do things, and smart ways to unpack them.
status: full
minutes: 50
---

The card shows a robot hero who doesn't just *have* facts (a name and a level) but can also *do* things: attack! In Topic 10, objects held information. Now they get **actions**, called methods. You'll also learn quick ways to unpack, loop over and copy objects, and get a first look at **classes**: blueprints for making many similar objects.

## Methods: functions inside objects

A property's value can be a **function**. Then it's called a **method**: something the object can do.

```js run
const hero = {
  name: "Zappy",
  level: 10,
  attack() {
    return "Zap!";
  }
};

console.log(hero.attack()); // Zap!
```

`attack() { ... }` is the short way to write a method. You call it like any function, with a dot and brackets. You've been doing this all along: `name.toUpperCase()` is a method on a string!

```quiz
--- kind
output
--- question
What does this print?
--- code
let dog = {
  bark() {
    return "Woof!";
  },
};
console.log(dog.bark());
--- right
`Woof!`
--- wrong
`bark`
`undefined`
```

```quiz
--- kind
choice
--- question
What is a method?
--- right
A function stored inside an object
--- wrong
A key with a number in it
A loop inside an object
```

## `this`: the object talking about itself

Inside a method, `this` means "**the object this method belongs to**". It lets a method read and change the object's own properties:

```js run
const hero = {
  name: "Zappy",
  level: 10,
  introduce() {
    return `I am ${this.name}, level ${this.level}`;
  },
  levelUp() {
    this.level++;
  }
};

console.log(hero.introduce()); // I am Zappy, level 10
hero.levelUp();
console.log(hero.introduce()); // I am Zappy, level 11
```

Use the normal method form (`levelUp() { }`) for methods that use `this`. Arrow functions don't get their own `this`, so `this.level` would not work inside one.

```try
--- title
A counter object
--- steps
1. Create `counter` with a property `count` starting at `0`.
2. Give it a method `add()` that adds 1 to `this.count`.
3. Call `counter.add()` three times, then print `counter.count`.
--- starter

--- tests
test("counter.count is 3", () => expect(counter.count).toBe(3));
test("The console prints 3", () => expect(logged()).toEqual(["3"]));
test("You used this", () => check(source().includes("this.count"), "Inside add, use this.count++"));
--- hint
`add() { this.count++; }`
--- solution
const counter = {
  count: 0,
  add() {
    this.count++;
  }
};
counter.add();
counter.add();
counter.add();
console.log(counter.count);
```

```quiz
--- kind
output
--- question
What does this print?
--- code
let player = {
  name: "Kai",
  intro() {
    return "I am " + this.name;
  },
};
console.log(player.intro());
--- right
`I am Kai`
--- wrong
`I am this.name`
`I am undefined`
--- why
Inside a method, `this` is the object the method belongs to.
```

## Destructuring: unpack in one line

**Destructuring** copies properties into variables with the same names, all at once:

```js run
const hero = { name: "Zappy", level: 10, power: "lightning" };

const name = hero.name;   // the long way
const level = hero.level;

const { power } = hero;   // the short way
console.log(name, level, power);
```

You can unpack several at once: `const { name, level } = hero;`. It works with arrays too, by position:

```js run
const colours = ["red", "green", "blue"];
const [first, second] = colours;
console.log(first, second); // red green
```

Here's the card's example, with a method and destructuring together:

```js run
const hero = {
  name: "Zappy",
  level: 10,
  attack() { return "Zap!"; }
};
const { name, level } = hero;
console.log(hero.attack());               // Zap!
console.log(`${name} is level ${level}`); // Zappy is level 10
console.log(Object.keys(hero));           // ["name", "level", "attack"]
```

Destructuring is great in function inputs, so you can use the names directly:

```js run
const describe = ({ name, level }) => `${name} (level ${level})`;
console.log(describe({ name: "Mo", level: 3 })); // Mo (level 3)
```

```try
--- title
Unpack the book
--- steps
1. Create `book` with `title` `"Holes"`, `author` `"Louis Sachar"` and `pages` `233`.
2. Use destructuring to make `title` and `author` variables in one line.
3. Print `` `${title} by ${author}` ``.
--- starter

--- tests
test('The console prints "Holes by Louis Sachar"', () => expect(logged()).toEqual(["Holes by Louis Sachar"]));
test("You used destructuring", () => check(/const\s*\{[^}]*title[^}]*\}\s*=\s*book/.test(source()), "Write const { title, author } = book;"));
--- hint
`const { title, author } = book;`
--- solution
const book = { title: "Holes", author: "Louis Sachar", pages: 233 };
const { title, author } = book;
console.log(`${title} by ${author}`);
```

```quiz
--- kind
output
--- question
What does this print?
--- code
let book = { title: "Holes", pages: 233 };
let { title, pages } = book;
console.log(title, pages);
--- right
`Holes 233`
--- wrong
`title pages`
`undefined undefined`
```

## Looping over an object

Objects aren't lists, so `for...of` doesn't work on them directly. These turn an object into arrays you can loop over:

| Method | Gives you | For `{ a: 1, b: 2 }` |
| --- | --- | --- |
| `Object.keys(obj)` | the keys | `["a", "b"]` |
| `Object.values(obj)` | the values | `[1, 2]` |
| `Object.entries(obj)` | `[key, value]` pairs | `[["a", 1], ["b", 2]]` |

```js run
const stock = { apples: 12, pears: 0, plums: 7 };

console.log(Object.keys(stock).length); // 3 kinds of fruit

for (const [fruit, count] of Object.entries(stock)) {
  console.log(`${fruit}: ${count}`);
}

const total = Object.values(stock).reduce((sum, n) => sum + n, 0);
console.log(total); // 19
```

```try
--- title
Pocket money report
--- steps
1. Create `savings` with `jan` `50`, `feb` `30` and `mar` `70`.
2. Use `Object.entries` and a `for...of` loop to print `"jan: 50"`, `"feb: 30"`, `"mar: 70"`.
--- starter

--- tests
test("The console prints a line for each month", () => expect(logged()).toEqual(["jan: 50", "feb: 30", "mar: 70"]));
test("You used Object.entries", () => check(source().includes("Object.entries("), "Loop over Object.entries(savings)"));
--- hint
`for (const [month, amount] of Object.entries(savings)) { ... }`
--- solution
const savings = { jan: 50, feb: 30, mar: 70 };
for (const [month, amount] of Object.entries(savings)) {
  console.log(`${month}: ${amount}`);
}
```

```quiz
--- kind
output
--- question
What does this print?
--- code
let stock = { apples: 3, pears: 5 };
for (let key in stock) {
  console.log(key);
}
--- right
`apples` then `pears`
--- wrong
`3` then `5`
`apples: 3` then `pears: 5`
--- why
`for...in` gives you the keys.
```

## Copying and merging

```video
--- src
copy-or-share.mp4
--- title
Why did my other variable change?
--- length
1 min 22 s
```

Just like arrays, `const b = a;` doesn't copy an object: both names point to the **same** object. Use spread (Topic 11) to make a copy:

```js run
const a = { hp: 100 };
const sameOne = a;
const copy = { ...a };

sameOne.hp = 50;
console.log(a.hp);    // 50: a changed too!
console.log(copy.hp); // 100: the copy is separate
```

Spread also merges objects. Later properties win:

```js run
const defaults = { sound: true, level: "easy" };
const choices = { level: "hard" };
console.log({ ...defaults, ...choices }); // { sound: true, level: "hard" }
```

```quiz
--- kind
output
--- question
What does this print?
--- code
let a = { x: 1 };
let b = a;
b.x = 99;
console.log(a.x);
--- right
`99`
--- wrong
`1`
`undefined`
--- why
`b = a` doesn't copy. Both names point to the same object.
```

```quiz
--- kind
output
--- question
What does this print?
--- code
let base = { size: "M", colour: "red" };
let mine = { ...base, colour: "blue" };
console.log(mine.colour, base.colour);
--- right
`blue red`
--- wrong
`blue blue`
`red red`
--- why
Spread makes a new object. Later keys win.
```

## A first look at classes

What if you need 30 heroes, all with a name, a level and an `attack` method? Writing 30 objects by hand would be slow. A **class** is a **blueprint**: you describe the shape once, then build as many objects as you like with `new`:

```js run
class Hero {
  constructor(name, level) {
    this.name = name;
    this.level = level;
  }
  introduce() {
    return `${this.name} is level ${this.level}`;
  }
}

const a = new Hero("Zappy", 10);
const b = new Hero("Blaze", 4);
console.log(a.introduce()); // Zappy is level 10
console.log(b.introduce()); // Blaze is level 4
```

| Part | Job |
| --- | --- |
| `class Hero` | names the blueprint (classes start with a capital letter) |
| `constructor(...)` | runs once when a new object is built; sets up its properties |
| `this.name = name` | stores the input on the new object |
| `new Hero(...)` | builds a new object from the blueprint |

Classes go much deeper, but this is enough to read them when you meet them.

```quiz
--- kind
output
--- question
What does this print?
--- code
class Pet {
  constructor(name) {
    this.name = name;
  }
  hello() {
    return "Hi, I'm " + this.name;
  }
}
let p = new Pet("Bo");
console.log(p.hello());
--- right
`Hi, I'm Bo`
--- wrong
`Hi, I'm name`
`Hi, I'm undefined`
```

```quiz
--- kind
choice
--- question
Which word makes a new object from a class?
--- right
`new`
--- wrong
`make`
`class`
```

## Common mistakes

**1. Calling a method without brackets.** `hero.attack` is the function itself. Call it: `hero.attack()`.

**2. Forgetting `this`.** Inside a method, `level` on its own isn't the object's level. Use `this.level`.

**3. Arrow methods with `this`.** `levelUp: () => { this.level++ }` doesn't work. Use `levelUp() { ... }`.

**4. Destructuring a name that isn't there.** `const { colour } = hero;` gives `undefined` if there's no `colour` key. Check the spelling.

**5. Thinking `=` copies.** Use `{ ...obj }` for a copy.

**6. Forgetting `new`.** `Hero("Zappy", 10)` is an error. Write `new Hero("Zappy", 10)`.

```quiz
--- kind
choice
--- question
Why does `this.name` not work here?
--- code
let cat = {
  name: "Tom",
  hi: () => "Hi " + this.name,
};
--- right
Arrow functions don't get their own `this`
--- wrong
Objects can't have methods
`name` is not allowed as a key
--- why
Write the method as `hi() { ... }` instead.
```

## Recap

- A **method** is a function in an object: `attack() { ... }`, called with `hero.attack()`.
- `this` inside a method means the object itself.
- Destructuring unpacks: `const { name, level } = hero;`.
- `Object.keys`, `Object.values` and `Object.entries` let you loop over objects.
- `{ ...obj }` copies; `{ ...a, ...b }` merges.
- A `class` is a blueprint; `new` builds objects from it.

```exercise
--- title
Say hello
--- case
Your robot needs to say hello. Make `robot` with `name` `"Bleep"` and a method `greet()` that returns `"Beep boop!"`, then print `robot.greet()`.
--- steps
1. Create `robot` with `name` `"Bleep"` and a method `greet()` that returns `"Beep boop!"`.
2. Print `robot.greet()`.
--- starter

--- tests
test('robot.greet() returns "Beep boop!"', () => expect(robot.greet()).toBe("Beep boop!"));
test("The console prints Beep boop!", () => expect(logged()).toEqual(["Beep boop!"]));
--- hint
`greet() { return "Beep boop!"; }`
--- solution
const robot = {
  name: "Bleep",
  greet() {
    return "Beep boop!";
  }
};
console.log(robot.greet());
```

```exercise
--- title
Use this
--- case
A pet app lets each pet introduce itself. Make `pet` with `name` `"Luna"` and a method `hello()` that returns `` `Hi, I'm ${this.name}` ``, using `this`, not the name typed again. Print `pet.hello()`.
--- steps
1. Create `pet` with `name` `"Luna"` and a method `hello()` that returns `` `Hi, I'm ${this.name}` ``.
2. Print `pet.hello()`.
--- starter

--- tests
test("pet.hello() returns \"Hi, I'm Luna\"", () => expect(pet.hello()).toBe("Hi, I'm Luna"));
test("It uses this.name", () => { pet.name = "Max"; expect(pet.hello()).toBe("Hi, I'm Max"); });
--- hint
Inside the method, write `this.name`.
--- solution
const pet = {
  name: "Luna",
  hello() {
    return `Hi, I'm ${this.name}`;
  }
};
console.log(pet.hello());
```

```exercise
--- title
Fix the call
--- case
The lion should roar, but the console shows the function itself instead of running it. Fix it so the console shows `Roar!`.
--- prompt
This prints the function instead of running it.
--- steps
1. Fix it so it prints `Roar!`.
--- starter
const lion = {
  roar() {
    return "Roar!";
  }
};
console.log(lion.roar);
--- tests
test("The console prints Roar!", () => expect(logged()).toEqual(["Roar!"]));
--- hint
Methods need brackets to run.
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
Bank account
--- case
A bank app keeps an `account` with a `balance` of `100`. Give it two methods: `deposit(amount)` adds `amount` to `this.balance`, and `withdraw(amount)` takes `amount` away. Deposit `50`, withdraw `30`, then print `account.balance`.
--- steps
1. Create `account` with `balance` `100`.
2. Add a method `deposit(amount)` that adds `amount` to `this.balance`.
3. Add a method `withdraw(amount)` that takes `amount` away from `this.balance`.
4. Deposit `50`, withdraw `30`, then print `account.balance`.
--- starter

--- tests
test("The console prints 120", () => expect(logged()).toEqual(["120"]));
test("deposit and withdraw change the balance", () => { const before = account.balance; account.deposit(10); account.withdraw(4); expect(account.balance).toBe(before + 6); });
--- hint
`deposit(amount) { this.balance += amount; }`
--- solution
const account = {
  balance: 100,
  deposit(amount) {
    this.balance += amount;
  },
  withdraw(amount) {
    this.balance -= amount;
  }
};
account.deposit(50);
account.withdraw(30);
console.log(account.balance);
```

```exercise
--- title
Unpack the city
--- case
A travel app shows where you are. `city` has `name` `"Durban"`, `country` `"South Africa"` and `beach` `true`. Unpack `name` and `country` in one line with destructuring, then print `` `${name}, ${country}` ``.
--- steps
1. Create `city` with `name` `"Durban"`, `country` `"South Africa"` and `beach` `true`.
2. Destructure `name` and `country` in one line.
3. Print `` `${name}, ${country}` ``.
--- starter

--- tests
test('The console prints "Durban, South Africa"', () => expect(logged()).toEqual(["Durban, South Africa"]));
test("You used destructuring", () => check(/const\s*\{[^}]*\}\s*=\s*city/.test(source()), "Write const { name, country } = city;"));
--- hint
`const { name, country } = city;`
--- solution
const city = { name: "Durban", country: "South Africa", beach: true };
const { name, country } = city;
console.log(`${name}, ${country}`);
```

```exercise
--- title
Count the keys
--- case
A profile page counts how many facts it has. `profile` has `user` `"kai"`, `age` `13`, `city` `"Accra"` and `pet` `"dog"`. Print how many keys it has, using `Object.keys`.
--- steps
1. Create `profile` with `user` `"kai"`, `age` `13`, `city` `"Accra"` and `pet` `"dog"`.
2. Print how many keys `profile` has, using `Object.keys`.
--- starter

--- tests
test("The console prints 4", () => expect(logged()).toEqual(["4"]));
test("You used Object.keys", () => check(source().includes("Object.keys("), "Use Object.keys(profile).length"));
--- hint
`Object.keys(profile).length`
--- solution
const profile = { user: "kai", age: 13, city: "Accra", pet: "dog" };
console.log(Object.keys(profile).length);
```

```exercise
--- title
Add up the votes
--- case
The class voted for lunch: `votes` has `pizza` `12`, `pasta` `8` and `salad` `5`. Use `Object.values` with a loop (or `reduce`) to work out the total, and print it. It should be `25`.
--- steps
1. Create `votes` with `pizza` `12`, `pasta` `8` and `salad` `5`.
2. Use `Object.values` and a loop (or `reduce`) to work out the total.
3. Print the total. It should be `25`.
--- starter

--- tests
test("The console prints 25", () => expect(logged()).toEqual(["25"]));
test("You used Object.values", () => check(source().includes("Object.values("), "Use Object.values(votes)"));
--- hint
`Object.values(votes).reduce((sum, n) => sum + n, 0)`
--- solution
const votes = { pizza: 12, pasta: 8, salad: 5 };
const total = Object.values(votes).reduce((sum, n) => sum + n, 0);
console.log(total);
```

```exercise
--- title
Copy, don't share
--- case
A game saves a copy of the player before a risky move, but changing `copy` also changes `original`, because they share one object. Fix the line that makes `copy` so it's a real copy. The console should show `5`, then `9`.
--- prompt
Changing `copy` also changes `original`. That's a bug!
--- steps
1. Fix the line that makes `copy` so it's a real copy. It should print `5`, then `9`.
--- starter
const original = { lives: 5 };
const copy = original;
copy.lives = 9;
console.log(original.lives);
console.log(copy.lives);
--- tests
test("The console prints 5, then 9", () => expect(logged()).toEqual(["5", "9"]));
--- hint
Spread makes a copy: `{ ...original }`.
--- solution
const original = { lives: 5 };
const copy = { ...original };
copy.lives = 9;
console.log(original.lives);
console.log(copy.lives);
```

```exercise
--- title
Pet blueprint
--- case
A pet game makes many pets from one blueprint. Write a class `Pet` whose `constructor(name, sound)` stores both on `this`, with a method `speak()` that returns `` `${this.name} says ${this.sound}` ``. Make `new Pet("Rex", "woof")` and print its `speak()`.
--- steps
1. Make a class `Pet` with a `constructor(name, sound)` that stores both on `this`.
2. Add a method `speak()` that returns `` `${this.name} says ${this.sound}` ``.
3. Create `new Pet("Rex", "woof")` and print its `speak()`.
--- starter

--- tests
test("The console prints Rex says woof", () => expect(logged()).toEqual(["Rex says woof"]));
test("Pet works for other pets too", () => expect(new Pet("Tom", "meow").speak()).toBe("Tom says meow"));
--- hint
`constructor(name, sound) { this.name = name; this.sound = sound; }`
--- solution
class Pet {
  constructor(name, sound) {
    this.name = name;
    this.sound = sound;
  }
  speak() {
    return `${this.name} says ${this.sound}`;
  }
}
const rex = new Pet("Rex", "woof");
console.log(rex.speak());
```

```exercise
--- title
Challenge: virtual pet
--- case
Build a virtual pet called `"Nugget"`, stored in `pet`, with `hunger` `5` and `energy` `5`. `eat()` lowers `hunger` by 2, but never below `0`. `play()` lowers `energy` by 3 and raises `hunger` by 1. `sleep()` sets `energy` back to `10`. `status()` returns `` `${this.name}: hunger ${this.hunger}, energy ${this.energy}` ``. Call `eat()`, `eat()`, `eat()`, `play()`, `sleep()`, then print `pet.status()`.
--- steps
1. Create `pet` with `name` `"Nugget"`, `hunger` `5` and `energy` `5`.
2. Method `eat()`: lowers `hunger` by 2 (but never below `0`).
3. Method `play()`: lowers `energy` by 3 and raises `hunger` by 1.
4. Method `sleep()`: sets `energy` back to `10`.
5. Method `status()`: returns `` `${this.name}: hunger ${this.hunger}, energy ${this.energy}` ``.
6. Call `eat()`, `eat()`, `eat()`, `play()`, `sleep()`, then print `pet.status()`.
--- starter

--- tests
test("The console prints the right status", () => expect(logged()).toEqual(["Nugget: hunger 1, energy 10"]));
test("hunger never goes below 0", () => { pet.hunger = 1; pet.eat(); expect(pet.hunger).toBe(0); });
test("play changes energy and hunger", () => { pet.energy = 6; pet.hunger = 2; pet.play(); expect([pet.energy, pet.hunger]).toEqual([3, 3]); });
--- hint
In `eat`: subtract 2, then `if (this.hunger < 0) { this.hunger = 0; }`.
--- solution
const pet = {
  name: "Nugget",
  hunger: 5,
  energy: 5,
  eat() {
    this.hunger -= 2;
    if (this.hunger < 0) {
      this.hunger = 0;
    }
  },
  play() {
    this.energy -= 3;
    this.hunger += 1;
  },
  sleep() {
    this.energy = 10;
  },
  status() {
    return `${this.name}: hunger ${this.hunger}, energy ${this.energy}`;
  }
};
pet.eat();
pet.eat();
pet.eat();
pet.play();
pet.sleep();
console.log(pet.status());
```
