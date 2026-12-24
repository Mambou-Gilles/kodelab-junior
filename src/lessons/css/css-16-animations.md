---
number: 16
title: Transforms & Animations
tagline: Make elements move, spin and bounce.
status: full
minutes: 45
---

The card shows the robot sliding a box along, spinning it, making it grow, drawing a film strip of a bouncing ball from start to finish, and pressing play on a loop. **Transforms** move, rotate and resize elements. **Animations** play a series of changes over time, all by themselves. A gently bouncing arrow, a spinning loading icon, a pulsing "New!" badge: small animations make a page fun, as long as you don't overdo it.

> The card's quick code example creates a `bounce` animation with `@keyframes`, but on its own it doesn't play: something has to **use** it with the `animation` property. You'll see how below.

## `transform`: move, rotate, grow

`transform` changes how an element is drawn **without** moving anything else around it. Neighbouring elements don't notice:

| Transform | Example | Does |
| --- | --- | --- |
| `translateX(…)` / `translateY(…)` | `translateY(-20px)` | moves (negative Y = up) |
| `translate(x, y)` | `translate(20px, 10px)` | moves both ways |
| `rotate(…)` | `rotate(45deg)` | turns, in degrees (`deg`) |
| `scale(…)` | `scale(1.5)` | grows (1.5 = 150%) or shrinks (0.5 = half) |

```html run
<style>
  .box { display: inline-block; width: 70px; height: 70px; margin: 25px; background: orange; text-align: center; line-height: 70px; }
  .move { transform: translateY(-20px); }
  .spin { transform: rotate(30deg); }
  .grow { transform: scale(1.3); }
</style>
<div class="box">normal</div>
<div class="box move">up</div>
<div class="box spin">rotate</div>
<div class="box grow">grow</div>
```

You can combine them, separated by spaces: `transform: rotate(10deg) scale(1.2);`.

```try
--- lang
html
--- title
Tilt the sign
--- steps
1. Tilt `.sign` with `transform: rotate(-5deg);`.
--- starter
<style>
  .sign { display: inline-block; background: gold; padding: 15px 25px; margin: 20px; font-weight: bold; }

</style>
<div class="sign">OPEN</div>
--- tests
test("The sign is rotated -5deg", () => check(getComputedStyle(find(".sign")).transform !== "none" && /rotate\(\s*-5deg\s*\)/.test(source()), "Use transform: rotate(-5deg);"));
--- hint
`.sign { transform: rotate(-5deg); }`
--- solution
<style>
  .sign { display: inline-block; background: gold; padding: 15px 25px; margin: 20px; font-weight: bold; }
  .sign { transform: rotate(-5deg); }
</style>
<div class="sign">OPEN</div>
```

```quiz
--- kind
choice
--- question
Which turns an element by 45 degrees?
--- right
`transform: rotate(45deg);`
--- wrong
`rotate: 45;`
`transform: turn-45;`
```

## Transforms and transitions

Transforms are perfect with the transitions from Topic 15. Hover over these:

```html run
<style>
  .card { display: inline-block; padding: 20px; margin: 15px; background: skyblue; border-radius: 10px; transition: transform 0.3s; }
  .card:hover { transform: translateY(-8px) rotate(-2deg); }
  .spinner:hover { transform: rotate(360deg); }
</style>
<div class="card">Lift</div>
<div class="card spinner">Spin</div>
```

```quiz
--- kind
choice
--- question
How do you make a button grow smoothly on hover?
--- right
`transition: transform 0.2s;` on the button, `transform: scale(1.1);` on hover
--- wrong
`animation: grow;` with nothing else
`width: hover;`
```

```quiz
--- kind
choice
--- question
Does `transform: scale(2)` push other elements away?
--- right
No, other elements don't move
--- wrong
Yes, they move to make room
It hides them
```

## `@keyframes`: describe the animation

A transition goes from A to B when something changes, like a hover. An **animation** can play **by itself**, as many times as you like, through as many steps as you like.

First, you describe the steps with `@keyframes` and give the animation a **name**. This is the card's example:

```
@keyframes bounce {
  from { transform: translateY(0); }
  to { transform: translateY(-20px); }
}
```

`from` is the start, `to` is the end. For more steps, use percentages: `0%` is the start, `100%` is the end, and you can add any steps in between:

```
@keyframes pulse {
  0%   { transform: scale(1); }
  50%  { transform: scale(1.2); }
  100% { transform: scale(1); }
}
```

```quiz
--- kind
fill
--- question
Fill in the gap.
--- code
___ bounce {
  0% { transform: translateY(0); }
  50% { transform: translateY(-20px); }
  100% { transform: translateY(0); }
}
--- right
`@keyframes`
--- wrong
`@animation`
`keyframes:`
```

```quiz
--- kind
choice
--- question
What do `0%` and `100%` mean in `@keyframes`?
--- right
The start and the end of the animation
--- wrong
The size of the element
Its colour
```

## `animation`: play it

`@keyframes` only **describes** the animation. To play it, give an element the `animation` property:

```
animation: bounce 0.6s infinite alternate;
```

| Part | Example | Means |
| --- | --- | --- |
| name | `bounce` | which `@keyframes` to play |
| duration | `0.6s` | how long one round takes |
| repeat | `infinite` (or `3`) | how many times |
| direction | `alternate` | play forwards, then backwards, and so on |

Put it all together, and the card's bounce finally moves:

```html run
<style>
  @keyframes bounce {
    from { transform: translateY(0); }
    to { transform: translateY(-20px); }
  }
  .ball {
    width: 50px; height: 50px; margin-top: 30px;
    border-radius: 50%;
    background: tomato;
    animation: bounce 0.6s infinite alternate;
  }
</style>
<div class="ball"></div>
```

Without `alternate`, the ball would jump back to the start at the end of each round. With it, it bounces smoothly up and down.

```try
--- lang
html
--- title
Play the bounce
--- steps
1. The `@keyframes bounce` is ready. Make `.arrow` play it: `0.5s`, `infinite`, `alternate`.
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
test("The arrow plays bounce", () => expect(getComputedStyle(find(".arrow")).animationName).toBe("bounce"));
test("It lasts 0.5s, forever, alternating", () => { const s = getComputedStyle(find(".arrow")); expect([s.animationDuration, s.animationIterationCount, s.animationDirection]).toEqual(["0.5s", "infinite", "alternate"]); });
--- hint
`.arrow { animation: bounce 0.5s infinite alternate; }`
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
Which plays the `bounce` animation forever, each lasting 1 second?
--- right
`animation: bounce 1s infinite;`
--- wrong
`animation: 1s;`
`play: bounce;`
```

## Animating other things

Keyframes can change almost any style, not just transforms: colours, sizes, opacity…

```html run
<style>
  @keyframes rainbow {
    0%   { background: tomato; }
    33%  { background: gold; }
    66%  { background: mediumseagreen; }
    100% { background: tomato; }
  }
  @keyframes fade-in {
    from { opacity: 0; }
    to { opacity: 1; }
  }
  @keyframes spin {
    to { transform: rotate(360deg); }
  }
  .party { padding: 15px; color: white; animation: rainbow 3s infinite; }
  .welcome { animation: fade-in 2s; }
  .loader { display: inline-block; font-size: 32px; animation: spin 1s linear infinite; }
</style>
<div class="party">Party mode!</div>
<p class="welcome">I faded in once (run it again to see).</p>
<div class="loader">⏳</div>
```

For spinning, `linear` keeps the speed the same all the way round. Without it, the default (`ease`) speeds up and slows down each turn.

```try
--- lang
html
--- title
Make a spinner
--- steps
1. Write `@keyframes spin` that goes `to { transform: rotate(360deg); }`.
2. Make `.loader` play `spin` for `1s`, `linear`, `infinite`.
--- starter
<style>
  .loader { display: inline-block; font-size: 40px; }

</style>
<div class="loader">⚙️</div>
--- tests
test("There's a spin keyframes that rotates 360deg", () => { const k = keyframes("spin"); check(k !== null, "Write @keyframes spin { ... }"); check([...k.cssRules].some((r) => r.style.transform === "rotate(360deg)"), "Inside it: to { transform: rotate(360deg); }"); });
test("The loader spins: 1s, linear, forever", () => { const s = getComputedStyle(find(".loader")); expect([s.animationName, s.animationDuration, s.animationTimingFunction, s.animationIterationCount]).toEqual(["spin", "1s", "linear", "infinite"]); });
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

```quiz
--- kind
choice
--- question
Which property can you animate to fade something in?
--- right
`opacity`
--- wrong
`display`
`font-family`
```

## Be kind with animations

A little movement is fun. Too much is distracting, and for some people, it can even make them feel dizzy or sick. Good habits:

- Keep animations short and small.
- Don't animate big chunks of text people are trying to read.
- Many devices have a "reduce motion" setting. You can respect it with a media query (from Topic 14):

```
@media (prefers-reduced-motion: reduce) {
  * { animation: none; transition: none; }
}
```

```quiz
--- kind
choice
--- question
Some people feel sick from big motion. What should your CSS do?
--- right
Turn animations off with `@media (prefers-reduced-motion: reduce)`
--- wrong
Make them faster
Nothing
```

```quiz
--- kind
choice
--- question
How often may something flash?
--- right
Never more than 3 times a second
--- wrong
As often as you like
10 times a second
```

## Common mistakes

**1. Forgetting the unit.** `rotate(45)` doesn't work. Write `rotate(45deg)`.

**2. Keyframes that never play.** `@keyframes` only describes; you need `animation: name …`.

**3. Name mismatch.** `@keyframes bounce` and `animation: bounse …` won't match. Check the spelling.

**4. No duration.** `animation: bounce;` has a duration of 0, so nothing happens. Add `0.6s`.

**5. Transforms on inline elements.** `transform` doesn't work on inline elements like `span`. Use `inline-block`.

```quiz
--- kind
choice
--- question
Your animation doesn't play. What is often missing?
--- right
A duration, like `1s`
--- wrong
A border
An id
```

## Recap

- `transform` moves (`translate`), turns (`rotate`), and resizes (`scale`) without pushing other things.
- `@keyframes name { from { } to { } }` describes an animation; use percentages for more steps.
- `animation: name duration repeat direction;` plays it.
- `infinite` repeats forever; `alternate` goes back and forth; `linear` keeps the speed steady.
- Keep animations small, and respect "reduce motion".

```exercise
--- lang
html
--- title
Move it up
--- case
A floating effect starts with a small move. Move `.up` `10px` up with `transform: translateY(-10px);`.
--- steps
1. Move `.up` `10px` up with `transform: translateY(-10px);`.
--- starter
<style>
  .up { display: inline-block; background: plum; padding: 10px; margin-top: 20px; }

</style>
<div class="up">Lift off</div>
--- tests
test("The box is moved up 10px", () => expect(getComputedStyle(find(".up")).transform).toBe("matrix(1, 0, 0, 1, 0, -10)"));
--- hint
`.up { transform: translateY(-10px); }`
--- solution
<style>
  .up { display: inline-block; background: plum; padding: 10px; margin-top: 20px; }
  .up { transform: translateY(-10px); }
</style>
<div class="up">Lift off</div>
```

```exercise
--- lang
html
--- title
Make it bigger
--- case
The star should be twice as big. Use `scale` on `.star`.
--- steps
1. Make `.star` twice as big with `scale`.
--- starter
<style>
  .star { display: inline-block; font-size: 30px; margin: 30px; }

</style>
<span class="star">⭐</span>
--- tests
test("The star is scaled by 2", () => expect(getComputedStyle(find(".star")).transform).toBe("matrix(2, 0, 0, 2, 0, 0)"));
--- hint
`transform: scale(2);`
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
Fix the rotate
--- case
The box doesn't turn, because its rotation is missing a unit. Fix it so it turns `45` degrees.
--- prompt
The box doesn't turn. Its rotation is missing a unit.
--- steps
1. Fix it so it turns `45` degrees.
--- starter
<style>
  .diamond { width: 60px; height: 60px; background: teal; margin: 30px; transform: rotate(45); }
</style>
<div class="diamond"></div>
--- tests
test("The box is rotated 45 degrees", () => { const m = getComputedStyle(find(".diamond")).transform; check(m.startsWith("matrix(0.707") , "Use rotate(45deg)."); });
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
Spin on hover
--- case
A wheel should spin when you point at it. Give `.wheel` `transition: transform 0.5s;`, and on hover rotate it `180deg`.
--- steps
1. Give `.wheel` `transition: transform 0.5s;`.
2. On hover, rotate it `180deg`.
--- starter
<style>
  .wheel { display: inline-block; font-size: 50px; }

</style>
<span class="wheel">🎡</span>
--- tests
test("The wheel has a 0.5s transition", () => expect(getComputedStyle(find(".wheel")).transitionDuration).toBe("0.5s"));
test("Hovered wheels rotate 180deg", () => expect((cssRule(".wheel:hover") || {}).transform).toBe("rotate(180deg)"));
--- hint
`.wheel:hover { transform: rotate(180deg); }`
--- solution
<style>
  .wheel { display: inline-block; font-size: 50px; }
  .wheel { transition: transform 0.5s; }
  .wheel:hover { transform: rotate(180deg); }
</style>
<span class="wheel">🎡</span>
```

```exercise
--- lang
html
--- title
Play the card's bounce
--- case
Make the ball bounce like on the card: copy the card's `@keyframes bounce`, and make `.ball` play it with `0.6s infinite alternate`.
--- steps
1. Copy the card's `@keyframes bounce`.
2. Make `.ball` play it: `0.6s infinite alternate`.
--- starter
<style>
  .ball { width: 40px; height: 40px; border-radius: 50%; background: tomato; margin-top: 30px; }

</style>
<div class="ball"></div>
--- tests
test("There's a bounce keyframes", () => check(keyframes("bounce") !== null, "Write @keyframes bounce { from { ... } to { ... } }"));
test("bounce goes from 0 to -20px", () => { const k = keyframes("bounce"); check(k && [...k.cssRules].some((r) => r.keyText === "100%" && r.style.transform === "translateY(-20px)"), "to { transform: translateY(-20px); }"); });
test("The ball plays bounce", () => { const s = getComputedStyle(find(".ball")); expect([s.animationName, s.animationDuration, s.animationIterationCount, s.animationDirection]).toEqual(["bounce", "0.6s", "infinite", "alternate"]); });
--- hint
The keyframes are on the card. Then `.ball { animation: bounce 0.6s infinite alternate; }`.
--- solution
<style>
  .ball { width: 40px; height: 40px; border-radius: 50%; background: tomato; margin-top: 30px; }
  @keyframes bounce {
    from { transform: translateY(0); }
    to { transform: translateY(-20px); }
  }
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
The animation doesn't play, because the name in the `animation` line doesn't match the `@keyframes` name. Fix the `animation` line.
--- prompt
The animation doesn't play: the names don't match.
--- steps
1. Fix the `animation` line so it uses the right name.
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
test("The bell plays wiggle", () => expect(getComputedStyle(find(".bell")).animationName).toBe("wiggle"));
--- hint
Check the spelling: `wiggle`.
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
Fade in
--- case
A message should appear gently. Write `@keyframes fade-in` from `opacity: 0` to `opacity: 1`, and make `.message` play it once over `2s`.
--- steps
1. Write `@keyframes fade-in` from `opacity: 0` to `opacity: 1`.
2. Make `.message` play it once, over `2s`.
--- starter
<style>

</style>
<p class="message">Welcome back!</p>
--- tests
test("There's a fade-in keyframes from 0 to 1", () => { const k = keyframes("fade-in"); check(k && [...k.cssRules].some((r) => r.keyText === "0%" && r.style.opacity === "0") && [...k.cssRules].some((r) => r.keyText === "100%" && r.style.opacity === "1"), "from { opacity: 0; } to { opacity: 1; }"); });
test("The message plays it for 2s", () => { const s = getComputedStyle(find(".message")); expect([s.animationName, s.animationDuration]).toEqual(["fade-in", "2s"]); });
--- hint
`.message { animation: fade-in 2s; }`
--- solution
<style>
  @keyframes fade-in {
    from { opacity: 0; }
    to { opacity: 1; }
  }
  .message { animation: fade-in 2s; }
</style>
<p class="message">Welcome back!</p>
```

```exercise
--- lang
html
--- title
Pulse
--- case
A badge should pulse to grab attention. Write `@keyframes pulse` with three steps (`0%` scale `1`, `50%` scale `1.2`, `100%` scale `1`), and make `.badge` play it for `1s`, forever.
--- steps
1. Write `@keyframes pulse` with three steps: `0%` scale `1`, `50%` scale `1.2`, `100%` scale `1`.
2. Make `.badge` play it for `1s`, forever.
--- starter
<style>
  .badge { display: inline-block; background: crimson; color: white; padding: 6px 12px; border-radius: 999px; margin: 20px; }

</style>
<span class="badge">NEW</span>
--- tests
test("pulse has a 50% step at scale(1.2)", () => { const k = keyframes("pulse"); check(k && [...k.cssRules].some((r) => r.keyText === "50%" && r.style.transform === "scale(1.2)"), "50% { transform: scale(1.2); }"); });
test("The badge pulses forever, 1s each", () => { const s = getComputedStyle(find(".badge")); expect([s.animationName, s.animationDuration, s.animationIterationCount]).toEqual(["pulse", "1s", "infinite"]); });
--- hint
Use percentages inside the keyframes for three steps.
--- solution
<style>
  .badge { display: inline-block; background: crimson; color: white; padding: 6px 12px; border-radius: 999px; margin: 20px; }
  @keyframes pulse {
    0% { transform: scale(1); }
    50% { transform: scale(1.2); }
    100% { transform: scale(1); }
  }
  .badge { animation: pulse 1s infinite; }
</style>
<span class="badge">NEW</span>
```

```exercise
--- lang
html
--- title
Reduce motion
--- case
Some people feel sick from moving things. Add a media query for `prefers-reduced-motion: reduce` that sets `.ball` to `animation: none;`.
--- steps
1. Add a media query for `prefers-reduced-motion: reduce` that sets `.ball` to `animation: none;`.
--- starter
<style>
  @keyframes bounce { to { transform: translateY(-20px); } }
  .ball { width: 40px; height: 40px; border-radius: 50%; background: tomato; margin-top: 30px; animation: bounce 0.6s infinite alternate; }

</style>
<div class="ball"></div>
--- tests
test("Reduced motion turns the animation off", () => { const r = mediaRule("prefers-reduced-motion: reduce", ".ball"); check(r && /none/.test(r.animationName || r.animation), "Write @media (prefers-reduced-motion: reduce) { .ball { animation: none; } }"); });
--- hint
`@media (prefers-reduced-motion: reduce) { .ball { animation: none; } }`
--- solution
<style>
  @keyframes bounce { to { transform: translateY(-20px); } }
  .ball { width: 40px; height: 40px; border-radius: 50%; background: tomato; margin-top: 30px; animation: bounce 0.6s infinite alternate; }
  @media (prefers-reduced-motion: reduce) {
    .ball { animation: none; }
  }
</style>
<div class="ball"></div>
```

```exercise
--- lang
html
--- title
Challenge: animated game button
--- case
Make an animated game button. `@keyframes glow` goes from `box-shadow: 0 0 0 gold` to `box-shadow: 0 0 20px gold`. `.play` plays `glow` for `1s`, `infinite` and `alternate`, and has `transition: transform 0.2s`. `.play:hover` uses `transform: scale(1.1)`, and `.play:active` uses `transform: scale(0.95)`.
--- steps
1. `@keyframes glow`: from `box-shadow: 0 0 0 gold` to `box-shadow: 0 0 20px gold`.
2. `.play`: plays `glow` for `1s`, `infinite`, `alternate`, and has `transition: transform 0.2s`.
3. `.play:hover`: `transform: scale(1.1)`.
4. `.play:active`: `transform: scale(0.95)`.
--- starter
<style>
  .play { background: gold; border: none; padding: 14px 30px; font-size: 22px; border-radius: 999px; margin: 30px; }

</style>
<button class="play">▶ PLAY</button>
--- tests
test("There's a glow keyframes", () => { const k = keyframes("glow"); check(k && [...k.cssRules].some((r) => r.keyText === "100%" && r.style.boxShadow.includes("20px")), "to { box-shadow: 0 0 20px gold; }"); });
test("The button glows: 1s, forever, alternating", () => { const s = getComputedStyle(find(".play")); expect([s.animationName, s.animationDuration, s.animationIterationCount, s.animationDirection]).toEqual(["glow", "1s", "infinite", "alternate"]); });
test("The button has a 0.2s transform transition", () => { const s = getComputedStyle(find(".play")); expect([s.transitionProperty, s.transitionDuration]).toEqual(["transform", "0.2s"]); });
test("Hover grows it and pressing shrinks it", () => expect([(cssRule(".play:hover") || {}).transform, (cssRule(".play:active") || {}).transform]).toEqual(["scale(1.1)", "scale(0.95)"]));
--- hint
One `@keyframes`, then three rules: `.play`, `.play:hover` and `.play:active`.
--- solution
<style>
  .play { background: gold; border: none; padding: 14px 30px; font-size: 22px; border-radius: 999px; margin: 30px; }
  @keyframes glow {
    from { box-shadow: 0 0 0 gold; }
    to { box-shadow: 0 0 20px gold; }
  }
  .play {
    animation: glow 1s infinite alternate;
    transition: transform 0.2s;
  }
  .play:hover { transform: scale(1.1); }
  .play:active { transform: scale(0.95); }
</style>
<button class="play">▶ PLAY</button>
```
