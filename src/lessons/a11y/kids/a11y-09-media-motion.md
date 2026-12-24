---
number: 9
title: Video, Sound and Motion
tagline: Captions, controls and calm!
status: full
minutes: 15
---

Videos and animations are fun. Let's make them fun for **everyone**!

## Controls

`controls` gives play, pause and volume buttons:

```html run
<video src="clip.mp4" width="320" controls></video>
```

```try
--- lang
html
--- title
Give the video controls
--- steps
1. Change `<video src="clip.mp4">` to `<video src="clip.mp4" controls>`.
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
Which gives a video play and pause buttons?
--- right
`controls`
--- wrong
`buttons`
`play`
```

## No surprises

Never start sound by itself (`autoplay`). Let people press play.

```try
--- lang
html
--- title
No surprise sound
--- prompt
Music that starts by itself is a problem: screen reader users can't hear their screen reader any more!
--- steps
1. Delete `autoplay`.
2. Add `controls`.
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
Should sound start by itself?
--- right
No, let people press play
--- wrong
Yes, loud
Always
```

## Captions and transcripts

| For | Add |
| --- | --- |
| Video | Captions (words on screen) |
| Audio | A transcript (all the words) |

```quiz
--- kind
choice
--- question
What do captions show?
--- right
The words that are spoken in a video
--- wrong
The video's file name
Nothing
```

```quiz
--- kind
choice
--- question
What is a transcript?
--- right
All the words of a sound file, written out
--- wrong
A music player
A picture
```

## Less motion

Moving things can make some people dizzy. Turn them off for them:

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
1. In `<style>`, type:

        @media (prefers-reduced-motion: reduce) {
          .spin { animation: none; }
        }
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

```quiz
--- kind
choice
--- question
Which lets people turn off moving things?
--- right
`prefers-reduced-motion`
--- wrong
`slow-down: yes`
`stop-it`
```

## What you learned

- `controls`, no `autoplay`.
- Captions and transcripts.
- `prefers-reduced-motion`.

```exercise
--- lang
html
--- title
Video controls
--- case
Nobody can stop this video! Add `controls`.
--- steps
1. Add `controls` inside `<video ...>`.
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
Add `controls` to the audio, so people can play the winning sound.
--- steps
1. Add `controls` inside `<audio ...>`.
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
Videos that start by themselves can scare people. Remove `autoplay`.
--- steps
1. Delete the word `autoplay`.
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
Add captions
--- case
Add captions for people who can't hear: put a `<track kind="captions" src="captions.vtt" srclang="en" label="English">` inside the video.
--- steps
1. Between `<video ...>` and `</video>`, type:

        <track kind="captions" src="captions.vtt" srclang="en" label="English">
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
Add the words of the radio clip: a `<details>` with the `<summary>` `Read the words`, and a `<p>` inside: `Hello and welcome to Robot Radio!`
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
Bouncing can make some people feel sick. Stop `.ball` when people ask for less motion (`prefers-reduced-motion`).
--- steps
1. In `<style>`, type:

        @media (prefers-reduced-motion: reduce) {
          .ball { animation: none; }
        }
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
