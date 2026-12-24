---
number: 16
title: Transforms & Animations
tagline: Make things move, spin and bounce!
status: full
minutes: 15
---

Let's make things move! **Transforms** move, spin and grow things. **Animations** make them move by themselves.

## Transform

| Code | Does |
| --- | --- |
| `transform: translateY(-20px);` | moves up |
| `transform: rotate(45deg);` | spins |
| `transform: scale(1.5);` | grows bigger |

```html run
<style>
  .box { display: inline-block; width: 60px; height: 60px; margin: 25px; background: orange; }
  .spin { transform: rotate(30deg); }
  .grow { transform: scale(1.3); }
</style>
<div class="box"></div>
<div class="box spin"></div>
<div class="box grow"></div>
```

```try
--- lang
html
--- title
Tilt it
--- steps
1. Type `.sign { transform: rotate(10deg); }`
--- starter
<style>
  .sign { display: inline-block; background: gold; padding: 15px; margin: 20px; }

</style>
<div class="sign">OPEN</div>
--- tests
test("The sign is rotated", () => check(getComputedStyle(find(".sign")).transform !== "none" && /rotate\(\s*10deg\s*\)/.test(source()), "Type transform: rotate(10deg);"));
--- hint
Don't forget `deg` after the number.
--- solution
<style>
  .sign { display: inline-block; background: gold; padding: 15px; margin: 20px; }
  .sign { transform: rotate(10deg); }
</style>
<div class="sign">OPEN</div>
```

```quiz
--- kind
choice
--- question
Which spins a box?
--- right
`transform: rotate(45deg);`
--- wrong
`spin: 45;`
`turn: yes;`
```

## Animation: 2 steps

**Step 1:** describe it with `@keyframes` and give it a name.

**Step 2:** play it with `animation`.

```html run
<style>
  @keyframes bounce {
    from { transform: translateY(0); }
    to { transform: translateY(-20px); }
  }
  .ball {
    width: 50px; height: 50px; margin-top: 30px;
    border-radius: 50%; background: tomato;
    animation: bounce 0.6s infinite alternate;
  }
</style>
<div class="ball"></div>
```

| Part | Means |
| --- | --- |
| `bounce` | the name |
| `0.6s` | how long |
| `infinite` | forever! |
| `alternate` | up, then down |

```try
--- lang
html
--- title
Bounce the arrow
--- steps
1. The keyframes are ready. Type `.arrow { animation: bounce 0.5s infinite alternate; }`
--- starter
<style>
  @keyframes bounce {
    from { transform: translateY(0); }
    to { transform: translateY(-15px); }
  }
  .arrow { display: inline-block; font-size: 40px; margin-top: 20px; }

</style>
<div class="arrow">⬇️</div>
--- tests
test("The arrow bounces", () => expect(getComputedStyle(find(".arrow")).animationName).toBe("bounce"));
--- hint
Type it on the empty line.
--- solution
<style>
  @keyframes bounce {
    from { transform: translateY(0); }
    to { transform: translateY(-15px); }
  }
  .arrow { display: inline-block; font-size: 40px; margin-top: 20px; }
  .arrow { animation: bounce 0.5s infinite alternate; }
</style>
<div class="arrow">⬇️</div>
```

```quiz
--- kind
choice
--- question
What are the 2 steps to animate?
--- right
Write `@keyframes`, then play it with `animation`
--- wrong
Draw it, then print it
`transition` twice
```

```quiz
--- kind
choice
--- question
Which plays an animation called `bounce` forever?
--- right
`animation: bounce 1s infinite;`
--- wrong
`play: bounce;`
`bounce: forever;`
```

## What you learned

- `transform` moves, spins and grows.
- `@keyframes` describes an animation.
- `animation` plays it.

```exercise
--- lang
html
--- title
Grow
--- case
Make the star twice as big: `.star` gets `transform: scale(2);`.
--- steps
1. Make `.star` bigger with `transform: scale(2);`.
--- starter
<style>
  .star { display: inline-block; font-size: 30px; margin: 30px; }

</style>
<span class="star">⭐</span>
--- tests
test("The star is scaled by 2", () => expect(getComputedStyle(find(".star")).transform).toBe("matrix(2, 0, 0, 2, 0, 0)"));
--- hint
`.star { transform: scale(2); }`
--- solution
<style>
  .star { display: inline-block; font-size: 30px; margin: 30px; }
  .star { transform: scale(2); }
</style>
<span class="star">⭐</span>
```

```exercise
--- lang
html
--- title
Move up
--- case
Lift the box up: `.up` gets `transform: translateY(-10px);`.
--- steps
1. Move `.up` up with `transform: translateY(-10px);`.
--- starter
<style>
  .up { display: inline-block; background: plum; padding: 10px; margin-top: 20px; }

</style>
<div class="up">Up!</div>
--- tests
test("The box moved up 10px", () => expect(getComputedStyle(find(".up")).transform).toBe("matrix(1, 0, 0, 1, 0, -10)"));
--- hint
`.up { transform: translateY(-10px); }`
--- solution
<style>
  .up { display: inline-block; background: plum; padding: 10px; margin-top: 20px; }
  .up { transform: translateY(-10px); }
</style>
<div class="up">Up!</div>
```

```exercise
--- lang
html
--- title
Fix the degrees
--- case
The box doesn't turn: a turn needs `deg`. Add `deg` after `45`.
--- steps
1. Add `deg` after `45`.
--- starter
<style>
  .diamond { width: 60px; height: 60px; background: teal; margin: 30px; transform: rotate(45); }
</style>
<div class="diamond"></div>
--- tests
test("The box is rotated", () => check(getComputedStyle(find(".diamond")).transform.startsWith("matrix(0.707"), "Use rotate(45deg)."));
--- hint
`rotate(45deg)`
--- solution
<style>
  .diamond { width: 60px; height: 60px; background: teal; margin: 30px; transform: rotate(45deg); }
</style>
<div class="diamond"></div>
```

```exercise
--- lang
html
--- title
Play the bounce
--- case
Make the ball bounce: `.ball` gets `animation: bounce 0.6s infinite alternate;`
--- steps
1. Make `.ball` play `bounce`: `animation: bounce 0.6s infinite alternate;`
--- starter
<style>
  @keyframes bounce {
    from { transform: translateY(0); }
    to { transform: translateY(-20px); }
  }
  .ball { width: 40px; height: 40px; border-radius: 50%; background: tomato; margin-top: 30px; }

</style>
<div class="ball"></div>
--- tests
test("The ball bounces", () => expect(getComputedStyle(find(".ball")).animationName).toBe("bounce"));
--- hint
Write a new `.ball` rule with the `animation` line.
--- solution
<style>
  @keyframes bounce {
    from { transform: translateY(0); }
    to { transform: translateY(-20px); }
  }
  .ball { width: 40px; height: 40px; border-radius: 50%; background: tomato; margin-top: 30px; }
  .ball { animation: bounce 0.6s infinite alternate; }
</style>
<div class="ball"></div>
```

```exercise
--- lang
html
--- title
Fix the name
--- case
The animation is spelled `wigle`, but its name is `wiggle`. Fix it.
--- steps
1. The animation says `wigle`. Change it to `wiggle`.
--- starter
<style>
  @keyframes wiggle {
    from { transform: rotate(-5deg); }
    to { transform: rotate(5deg); }
  }
  .bell { display: inline-block; font-size: 40px; animation: wigle 0.2s infinite alternate; }
</style>
<span class="bell">🔔</span>
--- tests
test("The bell wiggles", () => expect(getComputedStyle(find(".bell")).animationName).toBe("wiggle"));
--- hint
Two g's: `wiggle`.
--- solution
<style>
  @keyframes wiggle {
    from { transform: rotate(-5deg); }
    to { transform: rotate(5deg); }
  }
  .bell { display: inline-block; font-size: 40px; animation: wiggle 0.2s infinite alternate; }
</style>
<span class="bell">🔔</span>
```

```exercise
--- lang
html
--- title
Challenge: spinner
--- case
Make a loading spinner: type `@keyframes spin { to { transform: rotate(360deg); } }`, and make `.loader` play `spin` for `1s`, `linear`, `infinite`.
--- steps
1. Type `@keyframes spin { to { transform: rotate(360deg); } }`
2. Make `.loader` play `spin` for `1s`, `linear`, `infinite`.
--- starter
<style>
  .loader { display: inline-block; font-size: 40px; }

</style>
<div class="loader">⚙️</div>
--- tests
test("There's a spin keyframes", () => check(keyframes("spin") !== null, "Write @keyframes spin { ... }"));
test("The loader spins forever", () => { const s = getComputedStyle(find(".loader")); expect([s.animationName, s.animationIterationCount]).toEqual(["spin", "infinite"]); });
--- hint
`.loader { animation: spin 1s linear infinite; }`
--- solution
<style>
  .loader { display: inline-block; font-size: 40px; }
  @keyframes spin {
    to { transform: rotate(360deg); }
  }
  .loader { animation: spin 1s linear infinite; }
</style>
<div class="loader">⚙️</div>
```
