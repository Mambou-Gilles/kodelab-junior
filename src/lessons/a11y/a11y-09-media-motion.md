---
number: 9
title: Video, Sound and Motion
tagline: Controls, captions and transcripts, no surprise sound, and calm for people who need less motion.
status: full
minutes: 30
---

Videos, sounds and animations make pages fun. They also cause some of the biggest problems, unless you add a few simple things.

## Controls

Everyone needs to be able to play, pause, stop and change the volume. The `controls` attribute gives `<video>` and `<audio>` the browser's own buttons, which already work with the keyboard and screen readers.

```html run
<video src="clip.mp4" width="320" controls></video>
```

```try
--- lang
html
--- title
Give the video controls
--- steps
1. Add `controls` to the `<video>` so people can play, pause and change the volume.
--- starter
<h2>Our robot race</h2>
<video src="clip.mp4" width="320"></video>
--- tests
test("The video has controls", () => check(find("video").hasAttribute("controls"), "Add controls"));
--- hint
`controls` is a word on its own, with no `="..."`.
--- solution
<h2>Our robot race</h2>
<video src="clip.mp4" width="320" controls></video>
```

```quiz
--- kind
choice
--- question
Which attribute gives video the browser's play and pause buttons?
--- right
`controls`
--- wrong
`buttons`
`play`
```

## No surprises

`autoplay` with sound is a big problem: a screen reader user suddenly can't hear their screen reader, and anyone in a quiet room jumps. Rules:

| Do | Don't |
| --- | --- |
| Let people press play | `autoplay` with sound |
| If a video must start by itself: `autoplay muted` and short | Loud music in the background |
| Give a way to pause anything that moves for more than 5 seconds | Endless sliders with no pause button |

```try
--- lang
html
--- title
No surprise sound
--- prompt
Music that starts by itself is a problem: screen reader users can't hear their screen reader any more!
--- steps
1. Remove `autoplay` from the `<audio>`.
2. Add `controls` so people can press play themselves.
--- starter
<h2>Our club song</h2>
<audio src="song.mp3" autoplay></audio>
--- tests
test("The song doesn't play by itself", () => check(!find("audio").hasAttribute("autoplay"), "Remove autoplay"));
test("The song has controls", () => check(find("audio").hasAttribute("controls"), "Add controls"));
--- hint
Let people choose when to play.
--- solution
<h2>Our club song</h2>
<audio src="song.mp3" controls></audio>
```

```quiz
--- kind
choice
--- question
Why is `autoplay` with sound a problem?
--- right
Screen reader users suddenly can't hear their screen reader
--- wrong
It saves battery
It makes videos shorter
```

## Captions and transcripts

Deaf people and people in noisy (or very quiet) places need the **words** too:

| Media | Add |
| --- | --- |
| Video with speech | **Captions**: the words on the screen, in time with the video |
| Audio only (a podcast, a song) | A **transcript**: all the words, written out |
| Video with important pictures and no speech | A description of what happens |

Captions live in a `.vtt` file, added with `<track>`:

```html
<video src="clip.mp4" controls>
  <track kind="captions" src="captions.vtt" srclang="en" label="English">
</video>
```

A transcript can sit in a `<details>`, so it doesn't take up space:

```html run
<audio src="song.mp3" controls></audio>
<details>
  <summary>Read the words</summary>
  <p>Beep boop, we are the robots, we build and we code...</p>
</details>
```

```quiz
--- kind
choice
--- question
What do videos with speech need?
--- right
Captions
--- wrong
A louder sound
A bigger screen
```

```quiz
--- kind
choice
--- question
A podcast has no video. What should it have?
--- right
A transcript: all the words written out
--- wrong
Captions on a black screen
Nothing
```

## Less motion

Big moving, zooming and spinning things can make some people dizzy or sick. They can switch on **reduce motion** in their computer's settings, and your CSS can listen with `prefers-reduced-motion`:

```html run
<style>
  @keyframes bounce { 50% { transform: translateY(-20px); } }
  .ball { display: inline-block; font-size: 40px; animation: bounce 1s infinite; }
  @media (prefers-reduced-motion: reduce) {
    .ball { animation: none; }
  }
</style>
<span class="ball">⚽</span>
```

```try
--- lang
html
--- title
Calm for people who need it
--- prompt
Some people feel dizzy or sick when things spin and move. Their computer can ask for **reduced motion**.
--- steps
1. Add a `@media (prefers-reduced-motion: reduce)` block.
2. Inside it, give `.spin` the style `animation: none;`.
--- starter
<style>
  @keyframes turn { to { transform: rotate(360deg); } }
  .spin { animation: turn 1s linear infinite; font-size: 40px; display: inline-block; }

</style>
<span class="spin">⭐</span>
--- tests
const calm = (r) => r && (/none/.test(r.animation || "") || r.animationName === "none" || /none/.test(r.animationName || ""));
test("With reduced motion, the star stops spinning", () => check(calm(mediaRule("prefers-reduced-motion: reduce", ".spin")), "@media (prefers-reduced-motion: reduce) { .spin { animation: none; } }"));
--- hint
The `@media` block goes inside `<style>`, after the other rules.
--- solution
<style>
  @keyframes turn { to { transform: rotate(360deg); } }
  .spin { animation: turn 1s linear infinite; font-size: 40px; display: inline-block; }
  @media (prefers-reduced-motion: reduce) {
    .spin { animation: none; }
  }
</style>
<span class="spin">⭐</span>
```


Also: nothing should **flash** more than 3 times a second. Fast flashing can cause seizures.

```quiz
--- kind
choice
--- question
Which media query notices that someone wants less motion?
--- right
`prefers-reduced-motion: reduce`
--- wrong
`motion: slow`
`max-width: 600px`
```

## Common mistakes

| Mistake | Fix |
| --- | --- |
| `<video>` with no `controls` | Add `controls` |
| `autoplay` with sound | Let people press play |
| A video with no captions | `<track kind="captions">` |
| A podcast with no transcript | Write out the words |
| Spinning, bouncing things with no off switch | `prefers-reduced-motion` |
| Flashing effects | Never more than 3 flashes a second |

```quiz
--- kind
choice
--- question
How often may something flash?
--- right
Never more than 3 times a second
--- wrong
10 times a second
As often as you like
```

```quiz
--- kind
choice
--- question
Which is a media mistake?
--- right
An endless slideshow with no pause button
--- wrong
A video with captions
Audio with controls
```

## What you learned

- `controls` on video and audio; no `autoplay` with sound.
- Captions for videos, transcripts for audio.
- Calm things down with `@media (prefers-reduced-motion: reduce)`.
- Nothing flashes more than 3 times a second.

```exercise
--- lang
html
--- title
Video controls
--- case
Without controls, nobody can pause or stop this video. Add `controls` to it.
--- steps
1. Add `controls` to the video.
--- starter
<video src="demo.mp4" width="320"></video>
--- tests
test("The video has controls", () => check(find("video").hasAttribute("controls"), "Add controls"));
--- hint
Just the word `controls`.
--- solution
<video src="demo.mp4" width="320" controls></video>
```

```exercise
--- lang
html
--- title
Audio controls
--- case
The winning sound has no way to play it. Add `controls` to the audio.
--- steps
1. Add `controls` to the audio.
--- starter
<p>Listen to the winning sound:</p>
<audio src="win.mp3"></audio>
--- tests
test("The audio has controls", () => check(find("audio").hasAttribute("controls"), "Add controls"));
--- hint
Same as for video.
--- solution
<p>Listen to the winning sound:</p>
<audio src="win.mp3" controls></audio>
```

```exercise
--- lang
html
--- title
Stop the autoplay
--- case
A video that starts playing by itself can startle people and drown out screen readers. Remove `autoplay`, and keep `controls`.
--- steps
1. Remove `autoplay` from the video.
2. Keep `controls`.
--- starter
<video src="clip.mp4" width="320" controls autoplay></video>
--- tests
test("The video doesn't play by itself", () => check(!find("video").hasAttribute("autoplay"), "Remove autoplay"));
test("It still has controls", () => check(find("video").hasAttribute("controls"), "Keep controls"));
--- hint
Delete one word.
--- solution
<video src="clip.mp4" width="320" controls></video>
```

```exercise
--- lang
html
--- title
Silent if it must start
--- case
This background video must start by itself, so it has to be silent. Add `muted` to the video.
--- prompt
This background video must start by itself. Then it has to be muted.
--- steps
1. Add `muted` to the video.
--- starter
<video src="demo.mp4" width="320" autoplay loop></video>
--- tests
test("The autoplay video is muted", () => check(find("video").hasAttribute("muted"), "Add muted"));
--- hint
`muted`, a word on its own.
--- solution
<video src="demo.mp4" width="320" autoplay loop muted></video>
```

```exercise
--- lang
html
--- title
Add captions
--- case
Deaf viewers need captions. Inside the video, add `<track kind="captions" src="captions.vtt" srclang="en" label="English">`.
--- steps
1. Inside the video, add `<track kind="captions" src="captions.vtt" srclang="en" label="English">`.
--- starter
<video src="clip.mp4" width="320" controls>

</video>
--- tests
test("The video has a captions track", () => { const t = find("video track"); check(t && t.getAttribute("kind") === "captions", "Add <track kind=\"captions\" ...>"); });
test("The track says its language is English", () => expect(find("video track").getAttribute("srclang")).toBe("en"));
--- hint
`<track>` goes inside the `<video>`.
--- solution
<video src="clip.mp4" width="320" controls>
  <track kind="captions" src="captions.vtt" srclang="en" label="English">
</video>
```

```exercise
--- lang
html
--- title
A transcript
--- case
People who can't hear the radio clip need the words. Under the audio, add a `<details>` with the `<summary>` `Read the words`, and inside it a `<p>`: `Hello and welcome to Robot Radio!`
--- steps
1. Under the audio, add a `<details>` with the `<summary>` `Read the words`.
2. Put the words in a `<p>` inside it: `Hello and welcome to Robot Radio!`
--- starter
<audio src="song.mp3" controls></audio>
--- tests
test("There is a details with the summary Read the words", () => expect(textOf("details summary")).toBe("Read the words"));
test("The transcript has the words", () => check(textOf("details p").includes("Robot Radio"), "Put the words in a <p> inside <details>"));
--- hint
`<details><summary>...</summary><p>...</p></details>`
--- solution
<audio src="song.mp3" controls></audio>
<details>
  <summary>Read the words</summary>
  <p>Hello and welcome to Robot Radio!</p>
</details>
```

```exercise
--- lang
html
--- title
Stop the bounce
--- case
Bouncing can make some people feel sick. Add a reduced-motion `@media` block that sets `animation: none` for `.ball`.
--- steps
1. Add a reduced-motion `@media` block that sets `animation: none` for `.ball`.
--- starter
<style>
  @keyframes bounce { 50% { transform: translateY(-20px); } }
  .ball { display: inline-block; font-size: 40px; animation: bounce 1s infinite; }

</style>
<span class="ball">🏀</span>
--- tests
const calm = (r) => r && (/none/.test(r.animation || "") || r.animationName === "none" || /none/.test(r.animationName || ""));
test("With reduced motion, the ball stops", () => check(calm(mediaRule("prefers-reduced-motion: reduce", ".ball")), "@media (prefers-reduced-motion: reduce) { .ball { animation: none; } }"));
--- hint
Same as the Your turn task, with `.ball`.
--- solution
<style>
  @keyframes bounce { 50% { transform: translateY(-20px); } }
  .ball { display: inline-block; font-size: 40px; animation: bounce 1s infinite; }
  @media (prefers-reduced-motion: reduce) {
    .ball { animation: none; }
  }
</style>
<span class="ball">🏀</span>
```

```exercise
--- lang
html
--- title
Calm transitions too
--- case
Slow sliding and zooming transitions can also bother people. In a reduced-motion `@media` block, give `.card` the style `transition: none;`.
--- prompt
Slow sliding and zooming transitions can also bother people.
--- steps
1. In a reduced-motion `@media` block, give `.card` the style `transition: none;`.
--- starter
<style>
  .card { transition: transform 1s; padding: 20px; background: #eef3f1; }
  .card:hover { transform: scale(1.3); }

</style>
<div class="card">Hover me</div>
--- tests
test("With reduced motion, the card has no transition", () => { const r = mediaRule("prefers-reduced-motion: reduce", ".card"); check(r && /none|^0s/.test(r.transition || r.transitionDuration || ""), "@media (prefers-reduced-motion: reduce) { .card { transition: none; } }"); });
--- hint
`transition: none;`
--- solution
<style>
  .card { transition: transform 1s; padding: 20px; background: #eef3f1; }
  .card:hover { transform: scale(1.3); }
  @media (prefers-reduced-motion: reduce) {
    .card { transition: none; }
  }
</style>
<div class="card">Hover me</div>
```

```exercise
--- lang
html
--- title
Pause the slider
--- case
This slideshow moves on its own forever, and people need a way to stop it. Add a button that says `Pause slideshow` above the pictures.
--- prompt
This slider of pictures moves on its own forever. People need a way to stop it.
--- steps
1. Add a button that says `Pause slideshow` above the pictures.
--- starter
<div class="slides">
  <img src="cat.jpg" alt="A grey cat">
  <img src="dog.png" alt="A happy dog">
</div>
--- tests
test("There is a Pause slideshow button", () => expect(textOf("button")).toBe("Pause slideshow"));
test("The button comes before the pictures", () => check(find("button") && (find("button").compareDocumentPosition(find(".slides")) & 4), "Put the button above the slides"));
--- hint
`<button>Pause slideshow</button>` before the `<div>`.
--- solution
<button>Pause slideshow</button>
<div class="slides">
  <img src="cat.jpg" alt="A grey cat">
  <img src="dog.png" alt="A happy dog">
</div>
```

```exercise
--- lang
html
--- title
Challenge: the media page
--- case
Fix every media and motion problem on this page. The video needs `controls`, no `autoplay`, and a captions `<track>` (`captions.vtt`, `en`). The audio needs `controls` and a transcript in a `<details>` below it. The spinning logo must stop when people ask for reduced motion.
--- prompt
Fix every media and motion problem.
--- steps
1. The video needs `controls`, no `autoplay`, and a captions `<track>` (`captions.vtt`, `en`).
2. The audio needs `controls` and a transcript in a `<details>` below it.
3. The spinning logo must stop when people ask for reduced motion.
--- starter
<style>
  @keyframes turn { to { transform: rotate(360deg); } }
  .logo { animation: turn 2s linear infinite; }
</style>
<img src="logo.png" alt="" class="logo" width="60">
<video src="clip.mp4" width="320" autoplay></video>
<audio src="song.mp3"></audio>
--- tests
const calm = (r) => r && (/none/.test(r.animation || "") || r.animationName === "none" || /none/.test(r.animationName || ""));
test("The video has controls and no autoplay", () => check(find("video").hasAttribute("controls") && !find("video").hasAttribute("autoplay"), "controls, no autoplay"));
test("The video has English captions", () => check(find('video track[kind="captions"][srclang="en"]'), "<track kind=\"captions\" src=\"captions.vtt\" srclang=\"en\" label=\"English\">"));
test("The audio has controls", () => check(find("audio").hasAttribute("controls"), "Add controls to the audio"));
test("There is a transcript in a details", () => check(find("details summary") && textOf("details").length > textOf("details summary").length + 5, "<details><summary>...</summary><p>the words</p></details>"));
test("The logo stops with reduced motion", () => check(calm(mediaRule("prefers-reduced-motion: reduce", ".logo")), "@media (prefers-reduced-motion: reduce) { .logo { animation: none; } }"));
--- hint
Five checks: video controls, captions, audio controls, transcript, reduced motion.
--- solution
<style>
  @keyframes turn { to { transform: rotate(360deg); } }
  .logo { animation: turn 2s linear infinite; }
  @media (prefers-reduced-motion: reduce) {
    .logo { animation: none; }
  }
</style>
<img src="logo.png" alt="" class="logo" width="60">
<video src="clip.mp4" width="320" controls>
  <track kind="captions" src="captions.vtt" srclang="en" label="English">
</video>
<audio src="song.mp3" controls></audio>
<details>
  <summary>Read the words</summary>
  <p>Beep boop, we are the robots!</p>
</details>
```
