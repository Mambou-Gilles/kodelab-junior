---
number: 10
title: Objects
tagline: Group related information under names.
status: full
minutes: 50
---

The card shows a cat with labelled tags: name, age, likes milk. That's an **object**: one variable that keeps all the facts about one thing together, each with its own **label**. A game character has a name, health and level. A product has a name, price and stock. Objects are how JavaScript describes things.

## Why objects?

An array is great for a list of the same kind of thing. But what about all the facts about **one** cat?

```
const cat = ["Whiskers", 3, true];
```

What does `3` mean? What's `cat[2]`? You'd have to remember. An object gives every value a **name**, so the code explains itself.

```quiz
--- kind
choice
--- question
When is an object better than an array?
--- right
When each value needs a name, like name, age and score of one player
--- wrong
When you have a numbered list of things
Never: arrays can do everything
--- why
Objects store labelled values: key and value pairs.
```

```quiz
--- kind
choice
--- question
What do you call `name` in `{ name: "Sam" }`?
--- right
A key (or property)
--- wrong
An index
A method
```

## Making an object

An object uses **curly braces** `{ }`. Inside, each fact is a `key: value` pair, with commas between them:

```js run
const cat = {
  name: "Whiskers",
  age: 3,
  likesMilk: true
};

console.log(cat);
```

| Key | Value |
| --- | --- |
| `name` | `"Whiskers"` |
| `age` | `3` |
| `likesMilk` | `true` |

Each key-value pair is called a **property**. The keys are names, so they follow the same rules as variable names.

```quiz
--- kind
choice
--- question
Which line makes an object correctly?
--- right
`let cat = { name: "Tom", age: 3 };`
--- wrong
`let cat = [ name: "Tom", age: 3 ];`
`let cat = { name = "Tom", age = 3 };`
--- why
Curly brackets, `key: value`, with commas between.
```

```quiz
--- kind
output
--- question
What does this print?
--- code
let pet = { kind: "dog", legs: 4 };
console.log(pet.legs);
--- right
`4`
--- wrong
`legs`
`dog`
```

## Reading values

There are two ways to read a property:

```js run
const cat = { name: "Whiskers", age: 3 };

console.log(cat.name);    // Whiskers  (dot notation)
console.log(cat["age"]);  // 3         (bracket notation)
console.log(cat.colour);  // undefined: there's no colour key
```

Most of the time, use the **dot**: it's shorter and easier to read. Brackets are useful when the key is stored in a variable, which you'll see below.

```try
--- title
Describe a dog
--- steps
1. Create an object `dog` with `name` `"Rex"`, `age` `5` and `breed` `"Labrador"`.
2. Print the dog's name.
3. Print the dog's breed.
--- starter

--- tests
test("dog has the right name, age and breed", () => expect(dog).toEqual({ name: "Rex", age: 5, breed: "Labrador" }));
test("The console prints Rex, then Labrador", () => expect(logged()).toEqual(["Rex", "Labrador"]));
--- hint
`const dog = { name: "Rex", age: 5, breed: "Labrador" };` then `dog.name`.
--- solution
const dog = {
  name: "Rex",
  age: 5,
  breed: "Labrador"
};
console.log(dog.name);
console.log(dog.breed);
```

```quiz
--- kind
output
--- question
What does this print?
--- code
let player = { name: "Zoe", score: 80 };
console.log(player.name + " has " + player.score);
--- right
`Zoe has 80`
--- wrong
`name has score`
`player has 80`
```

## Changing and adding properties

Use `=` to change a property. If the key doesn't exist yet, it's **added**:

```js run
const cat = {
  name: "Whiskers",
  age: 3,
  likesMilk: true
};

cat.age = 4;           // change
cat.color = "orange";  // add a new property

console.log(cat.name);  // Whiskers
console.log(cat.age);   // 4
console.log(cat.color); // orange
```

This is the card's example. Like arrays, a `const` object can still change inside: `const` only stops you replacing the whole object.

To remove a property, use `delete`:

```js run
const player = { name: "Kim", secret: "1234" };
delete player.secret;
console.log(player); // { name: "Kim" }
```

```try
--- title
Level up
--- steps
1. Create `hero` with `name` `"Zara"` and `level` `1`.
2. Change `level` to `2`.
3. Add a new property `weapon` with the value `"bow"`.
4. Print `hero`.
--- starter

--- tests
test("hero is level 2 with a bow", () => expect(hero).toEqual({ name: "Zara", level: 2, weapon: "bow" }));
--- hint
`hero.level = 2;` and `hero.weapon = "bow";`
--- solution
const hero = { name: "Zara", level: 1 };
hero.level = 2;
hero.weapon = "bow";
console.log(hero);
```

```quiz
--- kind
output
--- question
What does this print?
--- code
let hero = { name: "Max" };
hero.power = "flying";
hero.name = "Maxi";
console.log(hero);
--- right
`{ name: "Maxi", power: "flying" }`
--- wrong
`{ name: "Max", power: "flying" }`
`{ name: "Maxi" }`
--- why
Assigning to a new key adds it. Assigning to an existing key changes it.
```

## Brackets with a variable

When the key is inside a variable, you **must** use brackets. A dot would look for a key literally called `key`:

```js run
const prices = { apple: 5, bread: 18, milk: 12 };
const item = "bread";

console.log(prices[item]); // 18
console.log(prices.item);  // undefined: there's no key called "item"
```

```quiz
--- kind
output
--- question
What does this print?
--- code
let prices = { apple: 5, pear: 7 };
let fruit = "pear";
console.log(prices[fruit]);
--- right
`7`
--- wrong
`undefined`
`5`
--- why
`prices[fruit]` uses the value of `fruit` ("pear") as the key.
```

```quiz
--- kind
choice
--- question
Why does `prices.fruit` not work in the code above?
--- right
It looks for a key literally called "fruit"
--- wrong
Dots never work on objects
Because 7 is a number
```

## Is the key there?

`"key" in object` tells you whether a property exists:

```js run
const bag = { torch: 1, rope: 2 };
console.log("rope" in bag);  // true
console.log("map" in bag);   // false
```

```quiz
--- kind
output
--- question
What does this print?
--- code
let box = { toy: "ball" };
console.log("toy" in box, box.hat);
--- right
`true undefined`
--- wrong
`true null`
`false undefined`
--- why
`in` checks if a key exists. Reading a missing key gives `undefined`.
```

```quiz
--- kind
choice
--- question
Which line checks if `user` has an `email` key?
--- right
`"email" in user`
--- wrong
`user.has(email)`
`email in "user"`
```

## Objects inside objects

A value can be another object, or an array. Chain the dots to go deeper:

```js run
const player = {
  name: "Kim",
  stats: { health: 80, power: 12 },
  items: ["sword", "map"]
};

console.log(player.stats.health); // 80
console.log(player.items[1]);     // map
```

```quiz
--- kind
output
--- question
What does this print?
--- code
let school = { name: "Oak", address: { city: "Paris" } };
console.log(school.address.city);
--- right
`Paris`
--- wrong
`address`
`undefined`
```

```quiz
--- kind
fill
--- question
Fill in the gap to read the score.
--- code
let game = { player: { name: "Ana", score: 9 } };
console.log(game.___.score);
--- right
`player`
--- wrong
`name`
`game`
```

## Arrays of objects

A list of things that each have several facts? Put objects inside an array. This is one of the most common shapes of data on the web:

```js run
const players = [
  { name: "Ana", score: 120 },
  { name: "Ben", score: 95 },
  { name: "Cleo", score: 140 }
];

for (const p of players) {
  console.log(p.name + " has " + p.score + " points");
}
```

```try
--- title
Class list
--- steps
1. Create `students`, an array of two objects: `{ name: "Thabo", grade: 7 }` and `{ name: "Lina", grade: 8 }`.
2. Loop over `students` and print `name + " is in grade " + grade` for each one.
--- starter

--- tests
test("The console prints a line for each student", () => expect(logged()).toEqual(["Thabo is in grade 7", "Lina is in grade 8"]));
test("students holds two objects", () => expect(students).toEqual([{ name: "Thabo", grade: 7 }, { name: "Lina", grade: 8 }]));
--- hint
`for (const s of students) { console.log(s.name + " is in grade " + s.grade); }`
--- solution
const students = [
  { name: "Thabo", grade: 7 },
  { name: "Lina", grade: 8 }
];
for (const s of students) {
  console.log(s.name + " is in grade " + s.grade);
}
```

```quiz
--- kind
output
--- question
What does this print?
--- code
let pets = [{ name: "Rex" }, { name: "Tom" }];
console.log(pets[1].name);
--- right
`Tom`
--- wrong
`Rex`
`name`
```

## Array or object?

| Use an… | When | Example |
| --- | --- | --- |
| **Array** `[ ]` | a list of things, in order | high scores, playlist |
| **Object** `{ }` | facts about one thing, by name | a player, a product |

```quiz
--- kind
choice
--- question
You want to store the 30 names in a class, in order. Which fits best?
--- right
An array
--- wrong
An object
A boolean
```

```quiz
--- kind
choice
--- question
You want to store one book's title, author and pages. Which fits best?
--- right
An object
--- wrong
An array
A number
```

## Common mistakes

**1. `=` instead of `:` inside the braces.** `{ name = "Rex" }` is an error. Use `{ name: "Rex" }`.

**2. Missing commas.** Every property except the last needs a comma after it.

**3. A dot with a variable key.** `prices.item` looks for a key called `item`. Use `prices[item]`.

**4. Quotes in dot notation.** `cat."name"` is an error. Use `cat.name` or `cat["name"]`.

**5. Spelling.** `cat.Name` and `cat.name` are different keys. Capital letters matter.

```quiz
--- kind
choice
--- question
Why is this an error?
--- code
let car = { colour: "red" speed: 100 };
--- right
A comma is missing between the properties
--- wrong
Objects can't hold numbers
`colour` must be in capitals
```

## Recap

- An object holds named facts: `{ key: value, key: value }`.
- Read with `obj.key` or `obj["key"]`. Use brackets when the key is in a variable.
- Change or add with `obj.key = value`. Remove with `delete obj.key`.
- `"key" in obj` checks whether a key exists.
- Objects can hold objects and arrays, and arrays can hold objects.

```exercise
--- title
My pet
--- case
A pet shop keeps a record card for each animal. Make an object `pet` for a fish: its `name` is `"Bubbles"`, its `type` is `"fish"` and its `age` is `2`. Then print `pet.type`.
--- steps
1. Create `pet` with `name` `"Bubbles"`, `type` `"fish"` and `age` `2`.
2. Print `pet.type`.
--- starter

--- tests
test("pet has the right properties", () => expect(pet).toEqual({ name: "Bubbles", type: "fish", age: 2 }));
test("The console prints fish", () => expect(logged()).toEqual(["fish"]));
--- hint
`const pet = { name: "Bubbles", type: "fish", age: 2 };`
--- solution
const pet = { name: "Bubbles", type: "fish", age: 2 };
console.log(pet.type);
```

```exercise
--- title
Fix the object
--- case
A school's student record in the editor has two mistakes in how the object is written. Run it, read the error, and fix the object so the console shows `"Kofi"`.
--- prompt
This object has two mistakes. Run it to see the error.
--- steps
1. Fix it so it prints `"Kofi"`.
--- starter
const person = {
  name = "Kofi"
  age: 12
};
console.log(person.name);
--- tests
test("The console prints Kofi", () => expect(logged()).toEqual(["Kofi"]));
--- hint
Use `:` between a key and its value, and a comma after each property.
--- solution
const person = {
  name: "Kofi",
  age: 12
};
console.log(person.name);
```

```exercise
--- title
Birthday
--- case
Your friend's profile, `friend`, has `name` `"Amara"` and `age` `11`. Today is her birthday! Add 1 to `friend.age` (don't just type 12), then print `friend.age`.
--- steps
1. Create `friend` with `name` `"Amara"` and `age` `11`.
2. It's her birthday: add 1 to `friend.age`.
3. Print `friend.age`.
--- starter

--- tests
test("friend.age is 12", () => expect(friend.age).toBe(12));
test("The console prints 12", () => expect(logged()).toEqual(["12"]));
--- hint
`friend.age += 1;` or `friend.age++;`
--- solution
const friend = { name: "Amara", age: 11 };
friend.age++;
console.log(friend.age);
```

```exercise
--- title
Add a property
--- case
A car dealer starts a record with just the `brand`, `"Toyota"`. Later they add more facts to the same `car` object: `colour` is `"red"` and `seats` is `5`. Print `car`.
--- steps
1. Create `car` with `brand` `"Toyota"`.
2. Add `colour` with the value `"red"`.
3. Add `seats` with the value `5`.
4. Print `car`.
--- starter

--- tests
test("car has brand, colour and seats", () => expect(car).toEqual({ brand: "Toyota", colour: "red", seats: 5 }));
--- hint
`car.colour = "red";`
--- solution
const car = { brand: "Toyota" };
car.colour = "red";
car.seats = 5;
console.log(car);
```

```exercise
--- title
Price lookup
--- case
A café till looks up prices. The `menu` object has `pie` at `25`, `chips` at `15` and `juice` at `10`. A customer's `order` is `"chips"`. Print the price of whatever is in `order`, using brackets with the variable.
--- steps
1. Create `menu` with `pie` `25`, `chips` `15` and `juice` `10`.
2. Create `order` holding `"chips"`.
3. Print the price of the `order`, using brackets.
--- starter

--- tests
test("The console prints 15", () => expect(logged()).toEqual(["15"]));
test("You used menu[order]", () => check(/menu\[\s*order\s*\]/.test(source()), "Use menu[order]: the key is in a variable."));
--- hint
`console.log(menu[order]);`
--- solution
const menu = { pie: 25, chips: 15, juice: 10 };
const order = "chips";
console.log(menu[order]);
```

```exercise
--- title
Remove the secret
--- case
A website stores an `account` with `user` `"ninja"` and `password` `"abc"`. Passwords should never be kept like this: delete the `password` property, then print whether `"password"` is still in `account`. It should be `false`.
--- steps
1. Create `account` with `user` `"ninja"` and `password` `"abc"`.
2. Delete the `password` property.
3. Print whether `"password"` is in `account`. It should be `false`.
--- starter

--- tests
test("account has no password", () => expect(account).toEqual({ user: "ninja" }));
test("The console prints false", () => expect(logged()).toEqual(["false"]));
--- hint
`delete account.password;` then `console.log("password" in account);`
--- solution
const account = { user: "ninja", password: "abc" };
delete account.password;
console.log("password" in account);
```

```exercise
--- title
Go deeper
--- case
A video game keeps its options inside its record. Make `game` with `title` `"Space Run"` and `settings`, which is itself an object with `sound` `true` and `level` `"hard"`. Print the level by going two dots deep: `game.settings.level`.
--- steps
1. Create `game` with `title` `"Space Run"` and `settings`, an object with `sound` `true` and `level` `"hard"`.
2. Print the level, using two dots.
--- starter

--- tests
test("The console prints hard", () => expect(logged()).toEqual(["hard"]));
test("You used game.settings.level", () => check(source().includes("game.settings.level"), "Chain the dots: game.settings.level"));
--- hint
`const game = { title: "Space Run", settings: { sound: true, level: "hard" } };`
--- solution
const game = {
  title: "Space Run",
  settings: { sound: true, level: "hard" }
};
console.log(game.settings.level);
```

```exercise
--- title
Character sheet
--- case
A role-playing game prints a line about each character. Write `describeHero(character)`, which returns `name + " the " + job + " (level " + level + ")"` using the character's properties. Test it with `{ name: "Mira", job: "wizard", level: 7 }` and print the result.
--- steps
1. Write a function `describeHero(character)` that returns `name + " the " + job + " (level " + level + ")"`.
2. Test it with `{ name: "Mira", job: "wizard", level: 7 }` and print the result.
--- starter

--- tests
test('describeHero gives "Mira the wizard (level 7)"', () => expect(describeHero({ name: "Mira", job: "wizard", level: 7 })).toBe("Mira the wizard (level 7)"));
test("It works for another character too", () => expect(describeHero({ name: "Bo", job: "knight", level: 2 })).toBe("Bo the knight (level 2)"));
test("You printed the result", () => expect(logged()).toEqual(["Mira the wizard (level 7)"]));
--- hint
Inside the function, use `character.name`, `character.job` and `character.level`.
--- solution
function describeHero(character) {
  return character.name + " the " + character.job + " (level " + character.level + ")";
}
console.log(describeHero({ name: "Mira", job: "wizard", level: 7 }));
```

```exercise
--- title
Top scorer
--- case
A quiz night has three `players`: `{ name: "Ana", score: 120 }`, `{ name: "Ben", score: 95 }` and `{ name: "Cleo", score: 140 }`. Use a loop to find who has the highest score, and print their name.
--- steps
1. Create `players`: `{ name: "Ana", score: 120 }`, `{ name: "Ben", score: 95 }` and `{ name: "Cleo", score: 140 }`.
2. Use a loop to find the player with the highest score.
3. Print their name.
--- starter

--- tests
test("The console prints Cleo", () => expect(logged()).toEqual(["Cleo"]));
test("You used a loop", () => check(/for\s*\(/.test(source()), "Loop over the players."));
--- hint
Start with `let best = players[0];` and replace it when `p.score > best.score`.
--- solution
const players = [
  { name: "Ana", score: 120 },
  { name: "Ben", score: 95 },
  { name: "Cleo", score: 140 }
];
let best = players[0];
for (const p of players) {
  if (p.score > best.score) {
    best = p;
  }
}
console.log(best.name);
```

```exercise
--- title
Challenge: shopping cart
--- case
An online shop's `cart` is an array of objects: `{ item: "pen", price: 8, qty: 3 }` and `{ item: "book", price: 40, qty: 1 }`. Write `cartTotal(cart)`, which adds up price × qty for every item and returns the total, then print `cartTotal(cart)`. It should be `64`.
--- steps
1. Create `cart`, an array of objects: `{ item: "pen", price: 8, qty: 3 }` and `{ item: "book", price: 40, qty: 1 }`.
2. Write a function `cartTotal(cart)` that returns the total cost (price × qty for each item, all added up).
3. Print `cartTotal(cart)`. It should be `64`.
--- starter

--- tests
test("cartTotal gives 64 for this cart", () => expect(cartTotal(cart)).toBe(64));
test("cartTotal works for another cart", () => expect(cartTotal([{ item: "a", price: 2, qty: 5 }])).toBe(10));
test("The console prints 64", () => expect(logged()).toEqual(["64"]));
--- hint
Inside the function: `let total = 0;` then loop and `total += line.price * line.qty;`
--- solution
const cart = [
  { item: "pen", price: 8, qty: 3 },
  { item: "book", price: 40, qty: 1 }
];

function cartTotal(cart) {
  let total = 0;
  for (const line of cart) {
    total += line.price * line.qty;
  }
  return total;
}

console.log(cartTotal(cart));
```
