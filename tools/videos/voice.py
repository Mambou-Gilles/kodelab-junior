"""Kokoro narration for the sample clips: speakable text, cached WAV files, and a scene mixin."""
import hashlib
import os
import re

import numpy as np
import soundfile as sf

HERE = os.path.dirname(os.path.abspath(__file__))
VOICE, SPEED = "af_heart", 0.95
_kokoro = None


def speakable(text):
    """Turn a caption with code in it into words a voice can read."""
    t = re.sub(r"\[\s*\.\.\.(\w+)\s*\]", r"square brackets with dot dot dot \1", text)
    t = re.sub(r"\{\s*\.\.\.(\w+)\s*\}", r"curly brackets with dot dot dot \1", t)
    t = t.replace('"', "").replace("...", "\u2026")
    t = t.replace("?.", "?").replace("!.", "!").replace("{", "").replace("}", "").replace(";", "")
    t = re.sub(r"\bi\+\+", "i plus plus", t)
    t = re.sub(r"([A-Za-z]+)\[(\w+)\]", r"\1 at index \2", t)
    t = re.sub(r"\[([\d, ]+)\]", r"the array \1", t)
    t = re.sub(r"([A-Za-z]+)\.([A-Za-z]+)", r"\1 dot \2", t)
    t = re.sub(r"(?:(?<=\s)|^)\.(?=[a-z])", "dot ", t)
    t = re.sub(r"#(\w+)", r"hash \1", t)
    t = re.sub(r"\bfn\b", "a function", t)
    t = re.sub(r"\bDOM\b", "dom", t)
    t = re.sub(r"(?<=\s)-([a-z])\b", r"dash \1", t)
    t = t.replace("()", " brackets")
    t = re.sub(r"(\w+)\(([^()]*)\)", r"\1 with \2", t)
    t = re.sub(r"([a-z])([A-Z])", r"\1 \2", t)
    t = re.sub(r"(\d+)px\b", r"\1 pixels", t)
    t = re.sub(r"(\d+)fr\b", r"\1 F R", t)
    t = re.sub(r"(\d+) ms\b", r"\1 milliseconds", t)
    t = re.sub(r"(\d)\. (End|Timer|Start)", r"\1 \2", t)
    t = re.sub(r"(\w+) < (\w+) is (true|false)", r"\1 is less than \2. That's \3", t)
    t = re.sub(r"(\w+) > (\w+) is (true|false)", r"\1 is greater than \2. That's \3", t)
    t = t.replace(" < ", " is less than ").replace(" > ", " is greater than ").replace(" = ", " equals ").replace(" + ", " plus ")
    t = re.sub(r"\b0\b", "zero", t)
    t = re.sub(r"\s+", " ", t).strip()
    return t


ENGINE = os.environ.get("KJ_VOICE", "kokoro")          # "kokoro" or "eleven"
ELEVEN_VOICE, ELEVEN_MODEL = "hpp4J3VqNfWAUOO0d1Us", "eleven_multilingual_v2"   # Bella
SPENT = {"chars": 0}


def eleven_tts(words, path):
    """Make `path` (a WAV) with ElevenLabs. The key is read from ~/.elevenlabs_key (or $ELEVENLABS_KEY_FILE), never from the project."""
    import json
    import subprocess
    import urllib.request
    key = open(os.environ.get("ELEVENLABS_KEY_FILE", os.path.expanduser("~/.elevenlabs_key"))).read().strip()
    body = json.dumps({"text": words, "model_id": ELEVEN_MODEL,
                       "voice_settings": {"stability": 0.5, "similarity_boost": 0.75, "style": 0.0, "use_speaker_boost": True, "speed": 0.95}}).encode()
    req = urllib.request.Request(f"https://api.elevenlabs.io/v1/text-to-speech/{ELEVEN_VOICE}?output_format=mp3_44100_128",
                                 data=body, headers={"xi-api-key": key, "Content-Type": "application/json", "Accept": "audio/mpeg"})
    with urllib.request.urlopen(req, timeout=60) as r:
        mp3 = r.read()
    os.makedirs(os.path.dirname(path), exist_ok=True)
    tmp = path[:-4] + ".mp3"
    open(tmp, "wb").write(mp3)
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", tmp, "-af", "adelay=50", "-ar", "44100", "-ac", "1", path + ".part.wav"], check=True)
    os.replace(path + ".part.wav", path)
    SPENT["chars"] += len(words)


def tts(text):
    """WAV path and length (seconds) for `text`, made once and cached."""
    global _kokoro
    words = speakable(text)
    if ENGINE == "dry":
        with open(os.path.join(HERE, "voice", "dry_lines.txt"), "a") as f:
            f.write(words + "\n")
        path = os.path.join(HERE, "voice", "silence.wav")
        dur = max(1.0, len(words) / 15.0)
        sf.write(path, np.zeros(int(44100 * dur)), 44100)
        return path, dur
    if ENGINE == "eleven":
        key = hashlib.sha1(f"eleven|{ELEVEN_VOICE}|{ELEVEN_MODEL}|0.95|{words}".encode()).hexdigest()[:16]
        path = os.path.join(HERE, "voice", "cache_eleven", key + ".wav")
        if not os.path.exists(path):
            eleven_tts(words, path)
        info = sf.info(path)
        return path, info.frames / info.samplerate
    key = hashlib.sha1(f"{VOICE}|{SPEED}|{words}".encode()).hexdigest()[:16]
    path = os.path.join(HERE, "voice", "cache", key + ".wav")
    if not os.path.exists(path):
        if _kokoro is None:
            from kokoro_onnx import Kokoro
            _kokoro = Kokoro(os.path.join(HERE, "voice", "kokoro-v1.0.onnx"), os.path.join(HERE, "voice", "voices-v1.0.bin"))
        audio, sr = _kokoro.create(words, voice=VOICE, speed=SPEED, lang="en-us")
        os.makedirs(os.path.dirname(path), exist_ok=True)
        sf.write(path, np.concatenate([np.zeros(int(sr * 0.05)), audio]), sr)
    info = sf.info(path)
    return path, info.frames / info.samplerate


class Narrated:
    """Mix into a scene: every caption is spoken; the next one waits until the voice has finished."""

    audio_end = 0.0

    def narrate(self, text, pause=0.2):
        path, dur = tts(text)
        gap = self.audio_end - self.renderer.time
        if gap > 0:
            self.wait(gap)
        self.add_sound(path)
        self.audio_end = self.renderer.time + dur + pause

    def caption(self, words, wait=0.0):
        self.narrate(words)
        super().caption(words, wait)

    def finish_voice(self, tail=1.0):
        gap = self.audio_end - self.renderer.time
        self.wait(max(gap, 0) + tail)
