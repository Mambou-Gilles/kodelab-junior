---
number: 8
title: Tables
tagline: Rows and columns, like a scoreboard.
status: full
minutes: 15
---

Tables put information in **rows** and **columns**, like a scoreboard. (The examples use a little CSS `<style>` line to draw the lines. You don't need to type it.)

## Rows and cells

| Tag | Job |
| --- | --- |
| `<table>` | Holds the whole table |
| `<tr>` | One row |
| `<td>` | One cell |

```html run
<style>td { border: 1px solid #999; padding: 6px 12px; }</style>
<table>
  <tr>
    <td>Alex</td>
    <td>95</td>
  </tr>
  <tr>
    <td>Mia</td>
    <td>88</td>
  </tr>
</table>
```

```try
--- lang
html
--- title
Tiny table
--- steps
1. Make a table with one row: `Cat` and `Meow`.
--- starter

--- tests
test("The table has one row", () => expect(findAll("table tr").length).toBe(1));
test("The cells are Cat and Meow", () => expect(findAll("table td").map((c) => c.textContent.trim())).toEqual(["Cat", "Meow"]));
--- hint
`<table>`, `<tr>`, two `<td>` cells, `</tr>`, `</table>`.
--- solution
<table>
  <tr>
    <td>Cat</td>
    <td>Meow</td>
  </tr>
</table>
```

```quiz
--- kind
choice
--- question
Which tag makes a row?
--- right
`<tr>`
--- wrong
`<td>`
`<row>`
```

## Header cells

`<th>` is for titles at the top of each column. They come out **bold**.

```html run
<style>th, td { border: 1px solid #999; padding: 6px 12px; }</style>
<table>
  <tr>
    <th>Player</th>
    <th>Score</th>
  </tr>
  <tr>
    <td>Alex</td>
    <td>95</td>
  </tr>
</table>
```

```try
--- lang
html
--- title
Scoreboard
--- steps
1. First row with `<th>`: `Team` and `Goals`.
2. Second row with `<td>`: `Lions` and `3`.
--- starter

--- tests
test("The headers are Team and Goals", () => expect(findAll("table th").map((c) => c.textContent.trim())).toEqual(["Team", "Goals"]));
test("The cells are Lions and 3", () => expect(findAll("table td").map((c) => c.textContent.trim())).toEqual(["Lions", "3"]));
--- hint
Row 1 uses `<th>`. Row 2 uses `<td>`.
--- solution
<table>
  <tr>
    <th>Team</th>
    <th>Goals</th>
  </tr>
  <tr>
    <td>Lions</td>
    <td>3</td>
  </tr>
</table>
```

```quiz
--- kind
choice
--- question
Which tag makes a bold header cell?
--- right
`<th>`
--- wrong
`<td>`
`<h1>`
```

## What you learned

- `<table>` holds it, `<tr>` makes rows, `<td>` makes cells.
- `<th>` makes bold title cells.
- Every row needs the same number of cells.

```exercise
--- lang
html
--- title
Colours
--- case
Make a table with one row and three cells: `Red`, `Green`, `Blue`.
--- steps
1. One row with three cells: `Red`, `Green`, `Blue`.
--- starter

--- tests
test("The cells are right", () => expect(findAll("table td").map((c) => c.textContent.trim())).toEqual(["Red", "Green", "Blue"]));
--- hint
Three `<td>` cells in one `<tr>`.
--- solution
<table>
  <tr>
    <td>Red</td>
    <td>Green</td>
    <td>Blue</td>
  </tr>
</table>
```

```exercise
--- lang
html
--- title
Two rows
--- case
Animal sounds table! Row 1: `Cat`, `Meow`. Row 2: `Dog`, `Woof`.
--- steps
1. Row 1: `Cat`, `Meow`.
2. Row 2: `Dog`, `Woof`.
--- starter

--- tests
test("There are two rows", () => expect(findAll("table tr").length).toBe(2));
test("The cells are right", () => expect(findAll("table td").map((c) => c.textContent.trim())).toEqual(["Cat", "Meow", "Dog", "Woof"]));
--- hint
Two `<tr>` rows, each with two `<td>` cells.
--- solution
<table>
  <tr>
    <td>Cat</td>
    <td>Meow</td>
  </tr>
  <tr>
    <td>Dog</td>
    <td>Woof</td>
  </tr>
</table>
```

```exercise
--- lang
html
--- title
Titles on top
--- case
The first row has titles, so its cells should be header cells. Change them from `<td>` to `<th>`.
--- steps
1. Change the first row's cells from `<td>` to `<th>`.
--- starter
<table>
  <tr>
    <td>Fruit</td>
    <td>Colour</td>
  </tr>
  <tr>
    <td>Banana</td>
    <td>Yellow</td>
  </tr>
</table>
--- tests
test("The first row uses <th>", () => expect(findAll("table tr")[0]?.querySelectorAll("th").length).toBe(2));
--- hint
Change `<td>` to `<th>` and `</td>` to `</th>` in row 1.
--- solution
<table>
  <tr>
    <th>Fruit</th>
    <th>Colour</th>
  </tr>
  <tr>
    <td>Banana</td>
    <td>Yellow</td>
  </tr>
</table>
```

```exercise
--- lang
html
--- title
Add a row
--- case
Sam joined the game! Add a row at the end: `Sam`, `72`.
--- steps
1. Add a new row at the end: `Sam`, `72`.
--- starter
<table>
  <tr>
    <th>Name</th>
    <th>Points</th>
  </tr>
  <tr>
    <td>Lee</td>
    <td>80</td>
  </tr>
</table>
--- tests
test("There are three rows", () => expect(findAll("table tr").length).toBe(3));
test("The last row is Sam, 72", () => expect(Array.from(findAll("table tr")[2]?.querySelectorAll("td") || []).map((c) => c.textContent.trim())).toEqual(["Sam", "72"]));
--- hint
Copy the Lee row and change the words.
--- solution
<table>
  <tr>
    <th>Name</th>
    <th>Points</th>
  </tr>
  <tr>
    <td>Lee</td>
    <td>80</td>
  </tr>
  <tr>
    <td>Sam</td>
    <td>72</td>
  </tr>
</table>
```

```exercise
--- lang
html
--- title
Missing cell
--- case
The Juice row has no price. Add `R20`.
--- steps
1. The Juice row needs a price. Add `R20`.
--- starter
<table>
  <tr>
    <th>Item</th>
    <th>Price</th>
  </tr>
  <tr>
    <td>Juice</td>
  </tr>
</table>
--- tests
test("Juice costs R20", () => expect(findAll("table tr")[1]?.children[1]?.textContent.trim()).toBe("R20"));
--- hint
Add `<td>R20</td>` after `<td>Juice</td>`.
--- solution
<table>
  <tr>
    <th>Item</th>
    <th>Price</th>
  </tr>
  <tr>
    <td>Juice</td>
    <td>R20</td>
  </tr>
</table>
```

```exercise
--- lang
html
--- title
Challenge: planets
--- case
Make a planets table. Headers: `Planet`, `Moons`. Rows: `Earth`, `1` and `Mars`, `2`.
--- steps
1. Headers: `Planet`, `Moons`.
2. Rows: `Earth`, `1` and `Mars`, `2`.
--- starter

--- tests
test("The headers are right", () => expect(findAll("table th").map((c) => c.textContent.trim())).toEqual(["Planet", "Moons"]));
test("The cells are right", () => expect(findAll("table td").map((c) => c.textContent.trim())).toEqual(["Earth", "1", "Mars", "2"]));
--- hint
Three rows: one with `<th>` cells, two with `<td>` cells.
--- solution
<table>
  <tr>
    <th>Planet</th>
    <th>Moons</th>
  </tr>
  <tr>
    <td>Earth</td>
    <td>1</td>
  </tr>
  <tr>
    <td>Mars</td>
    <td>2</td>
  </tr>
</table>
```
