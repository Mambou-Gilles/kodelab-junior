# Lesson videos (Manim)

Short narrated clips shown as "Watch it" boxes in lessons (a ```` ```video ```` block, files in `public/videos/`).

| Clip | Scene | Lesson part |
|---|---|---|
| loop-array | `loop_array.py` | JS 9 Arrays: Looping over an array |
| functions | `functions.py` | JS 8 Functions: `return` |
| array-methods | `array_methods.py` | JS 12: Functions as inputs (Kids: `.map()`) |
| callbacks | `callbacks.py` | JS 16 Timers: `setTimeout` |
| timers-async | `async_order.py` | JS 18: `async` and `await` (Kids: Asking takes time) |
| css-specificity | `css_specificity.py` | CSS 5: Counting specificity |
| box-model | `box_model.py` | CSS 6: The four layers |
| flexbox | `flexbox.py` | CSS 10: Switch it on |
| dom-events | `dom_events.py` | JS 14: What is the DOM? (Kids: Find a thing on the page) |
| copy-or-share | `references.py` | JS 13: Copying and merging (Coder only) |
| json-storage | `json_storage.py` | JS 17: Everything becomes a string (Kids: Objects need JSON) |
| promises | `promises.py` | JS 18: `fetch` and promises (Kids: Asking takes time) |
| css-position | `css_position.py` | CSS 13: `absolute` (Kids: A corner badge) |
| git-staging | `git_staging.py` | Git 4: Three places for your files |
| css-grid | `css_grid.py` | CSS 12: `grid-template-columns` (Kids: Make a grid) |
| git-branches | `git_branches.py` | Git 10: Merge a branch into main (Kids: Merge) |

- `kj.py`: the shared look (night colours, caption bar, code panel, recap). `voice.py`: narration.
  Captions are turned into spoken words by `speakable()` (`i++` → "i plus plus").
- Silent version: `manim -qh --disable_caching flexbox.py Flexbox`.
- Narrated (ElevenLabs voice "Bella"): put an API key (Text to Speech only) in `~/.elevenlabs_key`,
  then `KJ_VOICE=eleven ./render.sh narrated.py FlexboxVoice "out.mp4" "10 20"`. Every line is cached in
  `voice/cache_eleven/`, so re-renders don't spend credits again. `KJ_VOICE=dry` only lists the sentences.
  Free voice: `KJ_VOICE=kokoro` (needs the kokoro-onnx model files in `voice/`).
- For the site: loudness `-af loudnorm=I=-16:TP=-1.5`, then `-c:v libx264 -crf 26 -movflags +faststart`,
  and a cover picture `<name>.jpg` at about 2 s.
- Helpers: `./qc.sh file.py Scene "t1 t2"` (quick silent check frames), `./final.sh Scene "Name"` (narrated, loudness fixed),
  `./queue.sh` (several in turn). Add new `XVoice(Narrated, X)` classes to `narrated.py`.
- Never commit the API key, `voice/` (model and cache) or `media/`.
