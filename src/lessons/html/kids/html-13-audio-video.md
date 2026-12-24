---
number: 13
title: Audio & Video
tagline: Add sounds and movies!
status: full
minutes: 12
---

Let's add sound and video! You can use these practice files: `song.mp3`, `win.mp3`, `clip.mp4` and `demo.mp4`.

## Sound: `<audio>`

```html run
<audio src="win.mp3" controls></audio>
```

| Part | Job |
| --- | --- |
| `src` | Which sound to play |
| `controls` | Shows the play buttons |
| `</audio>` | The closing tag |

Without `controls`, you can't see the player at all!

```try
--- lang
html
--- title
Music!
--- steps
1. Add an audio player for `song.mp3` with `controls`.
--- starter

--- tests
test("It plays song.mp3", () => expect(find("audio")?.getAttribute("src")).toBe("song.mp3"));
test("It has controls", () => expect(find("audio")?.hasAttribute("controls")).toBe(true));
--- hint
`<audio src="song.mp3" controls></audio>`
--- solution
<audio src="song.mp3" controls></audio>
```

```quiz
--- kind
fill
--- question
Fill in the gap so you see play and pause buttons.
--- code
<audio src="song.mp3" ___></audio>
--- right
`controls`
--- wrong
`buttons`
`play`
```

## Video: `<video>`

Video works the same way. Use `width` to set the size.

```html run
<video src="clip.mp4" width="240" controls></video>
```

```try
--- lang
html
--- title
Movie time
--- steps
1. Add a video for `demo.mp4`, `200` wide, with `controls`.
--- starter

--- tests
test("It plays demo.mp4", () => expect(find("video")?.getAttribute("src")).toBe("demo.mp4"));
test("It is 200 wide with controls", () => { expect(find("video")?.getAttribute("width")).toBe("200"); expect(find("video")?.hasAttribute("controls")).toBe(true); });
--- hint
`<video src="demo.mp4" width="200" controls></video>`
--- solution
<video src="demo.mp4" width="200" controls></video>
```

```quiz
--- kind
choice
--- question
Which tag shows a video?
--- right
`<video>`
--- wrong
`<movie>`
`<img>`
```

## What you learned

- `<audio>` plays sound. `<video>` plays movies.
- `controls` shows the buttons.
- Both need a closing tag.

```exercise
--- lang
html
--- title
Win sound
--- case
Play a winning sound! Add an audio player for `win.mp3` with controls.
--- steps
1. Add an audio player for `win.mp3` with controls.
--- starter

--- tests
test("It plays win.mp3 with controls", () => { expect(find("audio")?.getAttribute("src")).toBe("win.mp3"); expect(find("audio")?.hasAttribute("controls")).toBe(true); });
--- hint
`<audio src="win.mp3" controls></audio>`
--- solution
<audio src="win.mp3" controls></audio>
```

```exercise
--- lang
html
--- title
Show the buttons
--- case
This music player is invisible! Add `controls` so people can press play.
--- steps
1. This player is invisible. Add `controls`.
--- starter
<audio src="song.mp3"></audio>
--- tests
test("It has controls", () => expect(find("audio")?.hasAttribute("controls")).toBe(true));
--- hint
`<audio src="song.mp3" controls></audio>`
--- solution
<audio src="song.mp3" controls></audio>
```

```exercise
--- lang
html
--- title
A video
--- case
Show a video! Add a video of `clip.mp4` with controls.
--- steps
1. Add a video for `clip.mp4` with controls.
--- starter

--- tests
test("It plays clip.mp4 with controls", () => { expect(find("video")?.getAttribute("src")).toBe("clip.mp4"); expect(find("video")?.hasAttribute("controls")).toBe(true); });
--- hint
`<video src="clip.mp4" controls></video>`
--- solution
<video src="clip.mp4" controls></video>
```

```exercise
--- lang
html
--- title
Bigger video
--- case
Make this video bigger: `300` pixels wide.
--- steps
1. Make this video `300` pixels wide.
--- starter
<video src="clip.mp4" controls></video>
--- tests
test("It is 300 wide", () => expect(find("video")?.getAttribute("width")).toBe("300"));
--- hint
Add `width="300"`.
--- solution
<video src="clip.mp4" width="300" controls></video>
```

```exercise
--- lang
html
--- title
Again and again
--- case
Make the music play again and again with `loop`.
--- steps
1. Add `loop` so the music plays again and again.
--- starter
<audio src="song.mp3" controls></audio>
--- tests
test("It loops", () => expect(find("audio")?.hasAttribute("loop")).toBe(true));
--- hint
`<audio src="song.mp3" controls loop></audio>`
--- solution
<audio src="song.mp3" controls loop></audio>
```

```exercise
--- lang
html
--- title
Challenge: game sounds
--- case
Make a game sounds page: an `<h2>` `Game Sounds`, an audio player for `win.mp3` with controls, and a video of `demo.mp4`, `160` wide, with controls.
--- steps
1. An `<h2>`: `Game Sounds`.
2. An audio player for `win.mp3` with controls.
3. A video for `demo.mp4`, `160` wide, with controls.
--- starter

--- tests
test('The h2 says "Game Sounds"', () => expect(textOf("h2")).toBe("Game Sounds"));
test("The audio is right", () => { expect(find("audio")?.getAttribute("src")).toBe("win.mp3"); expect(find("audio")?.hasAttribute("controls")).toBe(true); });
test("The video is right", () => { expect(find("video")?.getAttribute("src")).toBe("demo.mp4"); expect(find("video")?.getAttribute("width")).toBe("160"); expect(find("video")?.hasAttribute("controls")).toBe(true); });
--- hint
This is the card's example!
--- solution
<h2>Game Sounds</h2>
<audio src="win.mp3" controls></audio>
<video src="demo.mp4" width="160" controls></video>
```
