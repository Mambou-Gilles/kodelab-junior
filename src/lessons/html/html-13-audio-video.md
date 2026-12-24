---
number: 13
title: Audio & Video
tagline: Add sound effects, music and movies to your page.
status: full
minutes: 30
---

Pages can play sound and video with just one tag each. The card shows `<audio>` for sound and music, `<video>` for clips, and the `controls` attribute that gives visitors play, pause and volume buttons.

**Practice files:** this course has some sounds and videos you can use in your code: `song.mp3` and `win.mp3` (sounds), and `clip.mp4` and `demo.mp4` (short videos).

## `<audio>`: sound and music

`<audio>` plays a sound file. Like `<img>`, `src` says where the file is. Unlike `<img>`, `<audio>` **has** a closing tag.

```html run
<h2>Game Sounds</h2>
<audio src="win.mp3" controls></audio>
```

Press play on the player. Common sound files end in `.mp3`, `.wav` or `.ogg`.

```quiz
--- kind
choice
--- question
Which element plays a sound file?
--- right
`<audio>`
--- wrong
`<sound>`
`<mp3>`
```

```quiz
--- kind
choice
--- question
Which file type is a common audio format?
--- right
`.mp3`
--- wrong
`.jpg`
`.html`
```

## `controls`: the buttons

Without `controls`, the audio player is **invisible**: nobody can start it. `controls` shows the browser's built-in play button, progress bar and volume slider. Like `required` and `checked`, it's an attribute with **no value**: just write the word.

```html run
<p>With controls:</p>
<audio src="song.mp3" controls></audio>
<p>Without controls (nothing to see!):</p>
<audio src="song.mp3"></audio>
```

```try
--- lang
html
--- title
Add some music
--- steps
1. Add an `<audio>` player for `song.mp3` with play buttons.
--- starter

--- tests
test("There is an audio player for song.mp3", () => expect(find("audio")?.getAttribute("src")).toBe("song.mp3"));
test("It has controls", () => expect(find("audio")?.hasAttribute("controls")).toBe(true));
test("It has a closing tag", () => check(/<\/audio>/.test(source()), "Close it with </audio>."));
--- hint
`<audio src="song.mp3" controls></audio>`
--- solution
<audio src="song.mp3" controls></audio>
```

```quiz
--- kind
fill
--- question
Fill in the attribute that shows play and pause buttons.
--- code
<video src="clip.mp4" ___></video>
--- right
`controls`
--- wrong
`buttons`
`play`
```

## `<video>`: movies and clips

`<video>` works the same way, and you can set its size with `width` (and `height`), in pixels, like an image.

```html run
<video src="clip.mp4" width="240" controls></video>
```

The most common video format on the web is `.mp4`. Video files are big, so keep them short and small for your pages.

```try
--- lang
html
--- title
Show a clip
--- steps
1. Add a `<video>` for `demo.mp4`, `200` pixels wide, with controls.
--- starter

--- tests
test("There is a video for demo.mp4", () => expect(find("video")?.getAttribute("src")).toBe("demo.mp4"));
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
Which element shows a movie clip?
--- right
`<video>`
--- wrong
`<movie>`
`<img>`
```

## More attributes

| Attribute | What it does |
| --- | --- |
| `loop` | Starts again from the beginning when it ends. |
| `muted` | Starts with the sound off. |
| `autoplay` | Starts playing by itself. |
| `poster="picture.jpg"` | (Video only) A picture shown before the video starts. |

```html run
<video src="clip.mp4" width="240" poster="boat.jpg" controls loop></video>
```

**Be kind with `autoplay`.** Sound that starts by itself is annoying and can scare people. Most browsers block autoplay **with** sound anyway: they only allow it when the video is also `muted`. Background videos on websites usually use `autoplay muted loop` together.

```quiz
--- kind
choice
--- question
What does `loop` do on a video?
--- right
Starts it again when it ends
--- wrong
Makes it smaller
Hides it
```

```quiz
--- kind
choice
--- question
A video must start by itself. What else should it have?
--- right
`muted`, so it doesn't make a surprise sound
--- wrong
`loud`
`fast`
```

## Text for when it doesn't work

Anything you put **between** the opening and closing tags is shown only by very old browsers that can't play the file. It's a polite message:

```html run
<audio src="song.mp3" controls>
  Sorry, your browser can't play this sound.
</audio>
```

```quiz
--- kind
choice
--- question
Where do you put text for browsers that can't play the video?
--- right
Between `<video>` and `</video>`
--- wrong
In the `src`
In the `<title>`
```

```quiz
--- kind
choice
--- question
Who sees that fallback text?
--- right
Only people whose browser can't play the video
--- wrong
Everyone, always
Nobody, ever
```

## Several file formats: `<source>`

Different browsers support different file types. Instead of one `src`, you can list several `<source>` elements, and the browser plays the **first one it can**:

```html run
<video width="240" controls>
  <source src="clip.webm" type="video/webm">
  <source src="clip.mp4" type="video/mp4">
  Sorry, your browser can't play this video.
</video>
```

There's no `clip.webm` file here, so the browser skips it and plays `clip.mp4`. `<source>` is an empty element: no closing tag.

```quiz
--- kind
choice
--- question
Why use several `<source>` elements in one `<video>`?
--- right
The browser picks the first format it can play
--- wrong
To play all the videos at once
To make the video longer
```

```quiz
--- kind
choice
--- question
Where do `<source>` elements go?
--- right
Inside the `<video>` or `<audio>`
--- wrong
In the `<head>`
After `</video>`
```

## Videos from other websites

To show a video from a site like YouTube, you don't use `<video>`. Those sites give you an `<iframe>` code to copy, which shows a little piece of their page inside yours. You'll often find it under **Share → Embed**. It won't play inside this course's practice area, but it works on a real website.

```quiz
--- kind
choice
--- question
Which element shows a video from another website, like YouTube?
--- right
`<iframe>`
--- wrong
`<video>` with `href`
`<a>`
```

```quiz
--- kind
choice
--- question
Where do you usually get the code for that?
--- right
From the website's Share, then Embed button
--- wrong
By guessing the address
From the browser's history
```

## Common mistakes

**1. Forgetting `controls`.** Then the audio is invisible and the video can't be started.

**2. Forgetting the closing tag.** `<audio>` and `<video>` need `</audio>` and `</video>`.

**3. Autoplaying sound.** Use `autoplay` only with `muted`, and only when it really helps.

**4. Wrong file name.** Like images, the `src` must match the file exactly.

**5. Huge video files.** They make pages slow, especially on phones. Keep clips short.

```quiz
--- kind
choice
--- question
Your video shows but can't be played or paused. What is missing?
--- right
`controls`
--- wrong
`alt`
`loop`
```

## Recap

- `<audio src="..." controls></audio>` plays sound. `<video src="..." controls></video>` plays video.
- `controls` shows the play buttons. Without it, visitors can't play anything.
- `width` sets the video size. `loop`, `muted`, `autoplay` and `poster` change how it plays.
- Several `<source>` elements give the browser a choice of formats.
- Text between the tags is a fallback message.

Next up is **Topic 14: Mini Project: My First Website**, where you'll use everything you've learned.

```exercise
--- lang
html
--- title
Win sound
--- case
A game page plays a sound when you win. Add an audio player for `win.mp3` with controls, so people can play it.
--- steps
1. Add an audio player for `win.mp3` with controls.
--- starter

--- tests
test("It plays win.mp3", () => expect(find("audio")?.getAttribute("src")).toBe("win.mp3"));
test("It has controls", () => expect(find("audio")?.hasAttribute("controls")).toBe(true));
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
This music player is invisible, so nobody can press play. Add the attribute that shows its buttons.
--- prompt
This music player is invisible.
--- steps
1. Add the attribute that shows its buttons.
--- starter
<audio src="song.mp3"></audio>
--- tests
test("It has controls", () => expect(find("audio")?.hasAttribute("controls")).toBe(true));
--- hint
Add `controls` inside the opening tag.
--- solution
<audio src="song.mp3" controls></audio>
```

```exercise
--- lang
html
--- title
A video
--- case
A film club shows a short clip. Add a video of `clip.mp4`, `300` pixels wide, with controls.
--- steps
1. Add a video for `clip.mp4`, `300` pixels wide, with controls.
--- starter

--- tests
test("It plays clip.mp4", () => expect(find("video")?.getAttribute("src")).toBe("clip.mp4"));
test("It is 300 wide with controls", () => { expect(find("video")?.getAttribute("width")).toBe("300"); expect(find("video")?.hasAttribute("controls")).toBe(true); });
--- hint
`<video src="clip.mp4" width="300" controls></video>`
--- solution
<video src="clip.mp4" width="300" controls></video>
```

```exercise
--- lang
html
--- title
On repeat
--- case
Make this background music loop forever.
--- steps
1. Make this music loop forever.
--- starter
<audio src="song.mp3" controls></audio>
--- tests
test("It loops", () => expect(find("audio")?.hasAttribute("loop")).toBe(true));
test("It still has controls", () => expect(find("audio")?.hasAttribute("controls")).toBe(true));
--- hint
Add `loop` inside the opening tag.
--- solution
<audio src="song.mp3" controls loop></audio>
```

```exercise
--- lang
html
--- title
Background video
--- case
A homepage plays a silent video in the background. Make a video of `clip.mp4`, `240` wide, that starts by itself, has no sound and loops.
--- steps
1. Make a video for `clip.mp4`, `240` wide, that starts by itself with no sound and loops.
--- starter

--- tests
test("It plays clip.mp4 at 240 wide", () => { expect(find("video")?.getAttribute("src")).toBe("clip.mp4"); expect(find("video")?.getAttribute("width")).toBe("240"); });
test("It has autoplay, muted and loop", () => expect(["autoplay", "muted", "loop"].map((a) => find("video")?.hasAttribute(a))).toEqual([true, true, true]));
--- hint
`autoplay muted loop`
--- solution
<video src="clip.mp4" width="240" autoplay muted loop></video>
```

```exercise
--- lang
html
--- title
Cover picture
--- case
Before it plays, this video should show a cover picture. Give it the poster picture `boat.jpg`.
--- steps
1. Give the video the poster picture `boat.jpg`.
--- starter
<video src="clip.mp4" width="240" controls></video>
--- tests
test("The poster is boat.jpg", () => expect(find("video")?.getAttribute("poster")).toBe("boat.jpg"));
--- hint
`poster="boat.jpg"`
--- solution
<video src="clip.mp4" width="240" poster="boat.jpg" controls></video>
```

```exercise
--- lang
html
--- title
Polite message
--- case
Some old browsers can't play audio. Add the message `Your browser can't play this.` between the audio tags.
--- steps
1. Add the text `Your browser can't play this.` between the audio tags.
--- starter
<audio src="song.mp3" controls></audio>
--- tests
test("The fallback message is inside the audio tags", () => expect(find("audio")?.textContent.trim()).toBe("Your browser can't play this."));
--- hint
Put the words between `>` and `</audio>`.
--- solution
<audio src="song.mp3" controls>Your browser can't play this.</audio>
```

```exercise
--- lang
html
--- title
Two formats
--- case
Not every browser plays the same video format. Make a `<video>` (`240` wide, with controls) with no `src`, and inside it two `<source>` elements: first `clip.webm` (type `video/webm`), then `clip.mp4` (type `video/mp4`).
--- steps
1. Make a `<video>` (240 wide, with controls) with no `src`.
2. Inside it, two `<source>` elements: `clip.webm` (type `video/webm`) then `clip.mp4` (type `video/mp4`).
--- starter

--- tests
test("The video has no src of its own", () => expect(find("video")?.hasAttribute("src")).toBe(false));
test("The two sources are right, in order", () => expect(findAll("video source").map((s) => s.getAttribute("src") + " " + s.getAttribute("type"))).toEqual(["clip.webm video/webm", "clip.mp4 video/mp4"]));
test("It has controls and is 240 wide", () => { expect(find("video")?.hasAttribute("controls")).toBe(true); expect(find("video")?.getAttribute("width")).toBe("240"); });
--- hint
`<video width="240" controls>`, two `<source ...>` lines, `</video>`.
--- solution
<video width="240" controls>
  <source src="clip.webm" type="video/webm">
  <source src="clip.mp4" type="video/mp4">
</video>
```

```exercise
--- lang
html
--- title
The card's page
--- case
Build the game sounds page from the card. An `<h2>` `Game Sounds`, an audio player for `win.mp3` with controls, and a video of `demo.mp4`, `160` wide, with controls.
--- steps
1. An `<h2>`: `Game Sounds`.
2. An audio player for `win.mp3` with controls.
3. A video for `demo.mp4`, `160` wide, with controls.
--- starter

--- tests
test('The h2 says "Game Sounds"', () => expect(textOf("h2")).toBe("Game Sounds"));
test("The audio player is right", () => { expect(find("audio")?.getAttribute("src")).toBe("win.mp3"); expect(find("audio")?.hasAttribute("controls")).toBe(true); });
test("The video is right", () => { expect(find("video")?.getAttribute("src")).toBe("demo.mp4"); expect(find("video")?.getAttribute("width")).toBe("160"); expect(find("video")?.hasAttribute("controls")).toBe(true); });
--- hint
This is the card's example.
--- solution
<h2>Game Sounds</h2>
<audio src="win.mp3" controls></audio>
<video src="demo.mp4" width="160" controls></video>
```

```exercise
--- lang
html
--- title
Challenge: media page
--- case
Make your media page. An `<h1>` `My Media`; a `<section>` with an `<h2>` `Music` and an audio player for `song.mp3` with controls that loops; and a `<section>` with an `<h2>` `Movie` and a `<figure>` holding a video (`clip.mp4`, `260` wide, controls, poster `boat.jpg`) and a `<figcaption>`: `Our test clip`.
--- steps
1. An `<h1>`: `My Media`.
2. A `<section>` with an `<h2>` `Music` and an audio player for `song.mp3` with controls and loop.
3. A `<section>` with an `<h2>` `Movie` and a `<figure>` holding a video (`clip.mp4`, `260` wide, controls, poster `boat.jpg`) and a `<figcaption>`: `Our test clip`.
--- starter

--- tests
test('The h1 says "My Media"', () => expect(textOf("h1")).toBe("My Media"));
test("The music section is right", () => { const s = findAll("section")[0]; expect(s?.querySelector("h2")?.textContent.trim()).toBe("Music"); const a = s?.querySelector("audio"); expect(a?.getAttribute("src")).toBe("song.mp3"); expect(a?.hasAttribute("controls") && a?.hasAttribute("loop")).toBe(true); });
test("The movie section has the video in a figure", () => { const s = findAll("section")[1]; expect(s?.querySelector("h2")?.textContent.trim()).toBe("Movie"); const v = s?.querySelector("figure video"); expect(v?.getAttribute("src")).toBe("clip.mp4"); expect(v?.getAttribute("width")).toBe("260"); expect(v?.getAttribute("poster")).toBe("boat.jpg"); expect(v?.hasAttribute("controls")).toBe(true); });
test('The caption says "Our test clip"', () => expect(textOf("section figure figcaption")).toBe("Our test clip"));
--- hint
`<figure>` works for videos too, just like for images in Topic 6.
--- solution
<h1>My Media</h1>
<section>
  <h2>Music</h2>
  <audio src="song.mp3" controls loop></audio>
</section>
<section>
  <h2>Movie</h2>
  <figure>
    <video src="clip.mp4" width="260" poster="boat.jpg" controls></video>
    <figcaption>Our test clip</figcaption>
  </figure>
</section>
```
