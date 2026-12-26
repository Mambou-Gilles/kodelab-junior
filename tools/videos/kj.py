"""Shared look for the Kodelab Junior sample clips (night colours, captions, code panel, recap)."""
from manim import *

BG, CARD, LINE = "#1f2023", "#292b2f", "#43464c"
INK, MUTED = "#eef0f2", "#9aa0a8"
ACCENT, MINT, GOLD = "#ef5246", "#3ccf91", "#f2c14e"
KEY, FUNC, STR, NUM = "#c792ea", "#82aaff", "#ecc48d", "#f78c6c"
PROP, SEL = "#82aaff", "#c3e88d"
SANS, MONO = "Inter", "DejaVu Sans Mono"

config.background_color = BG
config.pixel_width, config.pixel_height, config.frame_rate = 1920, 1080, 30


def mono(s, size=26, color=INK, **kw):
    return Text(s, font=MONO, font_size=size, color=color, **kw)


def sans(s, size=30, color=INK, weight=NORMAL):
    return Text(s, font=SANS, font_size=size, color=color, weight=weight)


def part(text, line, sub, nth=0):
    """The characters of `sub` inside a Text made from `line` (Text drops spaces)."""
    flat, key = line.replace(" ", ""), sub.replace(" ", "")
    i = -1
    for _ in range(nth + 1):
        i = flat.find(key, i + 1)
    if i < 0:
        raise ValueError(f"{sub!r} not in {line!r}")
    return text[i:i + len(key)]


def card(w, h, fill=CARD, stroke=LINE, r=0.2, sw=1.5):
    return RoundedRectangle(width=w, height=h, corner_radius=r, fill_color=fill, fill_opacity=1, stroke_color=stroke, stroke_width=sw)


class KJScene(Scene):
    """Title card, caption bar, a code panel with line highlight, and a recap card."""

    def narrate(self, text, pause=0.2):
        """No voice in the silent clips; voice.Narrated replaces this."""

    def voice_left(self):
        return max(0.0, getattr(self, "audio_end", 0.0) - self.renderer.time)

    def catch_up(self):
        """Wait until the voice has finished the line it is reading (no-op in silent clips)."""
        left = self.voice_left()
        if left > 0.02:
            self.wait(left)

    def setup(self):
        self.cap, self.mark = None, None
        self.cap_box = card(13.4, 0.9, r=0.2, sw=1).move_to([0, -3.4, 0])

    # ---- title ----
    def title_card(self, tag, title, sub):
        t1 = sans(tag, 26, ACCENT, BOLD)
        t2 = sans(title, 54, INK, BOLD)
        if t2.width > 13:
            t2.scale_to_fit_width(13)
        t3 = sans(sub, 30, MUTED)
        g = VGroup(t1, t2, t3).arrange(DOWN, buff=0.35)
        self.narrate(f"{title}. {sub}")
        self.play(FadeIn(t1, shift=UP * 0.2), FadeIn(t2, shift=UP * 0.2), run_time=0.8)
        self.play(FadeIn(t3), run_time=0.6)
        self.wait(max(1.6, self.voice_left()))
        self.play(FadeOut(g), run_time=0.5)

    # ---- captions ----
    def caption(self, words, wait=0.0):
        new = sans(words, 30)
        if new.width > 12.6:
            new.scale_to_fit_width(12.6)
        new.move_to(self.cap_box)
        if self.cap is None:
            self.play(FadeIn(new, shift=UP * 0.15), run_time=0.5)
        else:
            self.play(FadeOut(self.cap, shift=UP * 0.15), FadeIn(new, shift=UP * 0.15), run_time=0.5)
        self.cap = new
        if wait:
            self.wait(wait)

    # ---- code panel ----
    def code_panel(self, code, colors, center, width, top_y, size=20, step=0.47, label="Your code", indent=0.5, pad_y=0.35):
        """Make a code card holding `code` (a list of lines). Returns the card group (not yet shown)."""
        self.code = code
        n = len(code)
        h = (n - 1) * step + 2 * pad_y + 0.3
        self.code_card = card(width, h, r=0.22).move_to([center, top_y - h / 2, 0])
        self.code_label = sans(label, 20, MUTED).next_to(self.code_card, UP, buff=0.12).align_to(self.code_card, LEFT).shift(RIGHT * 0.15)
        self.lines = VGroup()
        first_y = top_y - pad_y - 0.15
        for k, src in enumerate(code):
            y = first_y - k * step
            if not src.strip():
                self.lines.add(Dot(radius=0.001, fill_opacity=0).move_to([self.code_card.get_left()[0] + 0.5, y, 0]))
                continue
            t = mono(src.strip(), size, t2c=colors)
            lead = (len(src) - len(src.lstrip())) // 2
            t.move_to([0, y, 0]).align_to(self.code_card, LEFT).shift(RIGHT * (0.35 + lead * indent))
            self.lines.add(t)
        self.step = step
        self.hl = RoundedRectangle(width=width - 0.2, height=step, corner_radius=0.08, fill_color=GOLD, fill_opacity=0, stroke_width=0)
        self.hl.move_to([self.code_card.get_x(), self.lines[0].get_y(), 0])
        return VGroup(self.code_card, self.code_label)

    def show_code(self, extra=()):
        self.play(FadeIn(self.code_card), FadeIn(self.code_label), *[FadeIn(e) for e in extra], run_time=0.6)
        self.add(self.hl)
        self.play(LaggedStart(*[FadeIn(l, shift=RIGHT * 0.1) for l in self.lines], lag_ratio=0.15), run_time=1.2)

    def focus(self, rows, sub=None, nth=0, run_time=0.45, extra=()):
        """Light up code lines `rows` (a list); box a part of the first one. None hides the highlight."""
        anims = list(extra)
        if rows is None:
            anims.append(self.hl.animate.set_fill(GOLD, 0))
        else:
            top, bottom = self.lines[rows[0]], self.lines[rows[-1]]
            h = top.get_y() - bottom.get_y() + self.step - 0.01
            target = RoundedRectangle(width=self.hl.width, height=h, corner_radius=0.08, fill_color=GOLD, fill_opacity=0.13, stroke_width=0)
            target.move_to([self.hl.get_x(), (top.get_y() + bottom.get_y()) / 2, 0])
            anims.append(Transform(self.hl, target))
        if sub:
            box = SurroundingRectangle(part(self.lines[rows[0]], self.code[rows[0]].strip(), sub, nth), color=GOLD, buff=0.07, corner_radius=0.06, stroke_width=3)
            if self.mark is not None:
                anims.append(Transform(self.mark, box))
            else:
                self.mark = box
                anims.append(Create(box))
        elif self.mark is not None:
            anims.append(FadeOut(self.mark))
            self.mark = None
        self.play(*anims, run_time=run_time)

    def swap_line(self, k, new_src, colors, run_time=0.6):
        """Change code line k to `new_src` (same indent)."""
        old = self.lines[k]
        t = mono(new_src.strip(), old.font_size if hasattr(old, "font_size") else 20, t2c=colors)
        t.move_to(old).align_to(old, LEFT)
        self.code[k] = new_src
        self.play(FadeOut(old), FadeIn(t), run_time=run_time)
        self.lines[k] = t

    # ---- recap ----
    def recap(self, pairs, your_turn, code_size=26, split=-0.2, left=-6.4):
        self.catch_up()
        self.play(FadeOut(Group(*self.mobjects)), run_time=0.6)
        self.cap, self.mark = None, None
        rt = sans("Remember", 48, INK, BOLD)
        rows = VGroup()
        for n, (c, t) in enumerate(pairs):
            code = mono(c, code_size, GOLD).move_to([0, -n * 0.75, 0]).align_to([left, 0, 0], LEFT)
            words = sans(t, 30, INK).move_to([0, -n * 0.75, 0]).align_to([split, 0, 0], LEFT)
            rows.add(VGroup(code, words))
        if rows.width > 13.2:
            rows.scale_to_fit_width(13.2)
        rows.move_to(ORIGIN)
        nxt = sans(your_turn, 30, ACCENT, BOLD)
        if nxt.width > 13:
            nxt.scale_to_fit_width(13)
        VGroup(rt, rows, nxt).arrange(DOWN, buff=0.6)
        self.narrate("Remember. " + " ".join(f"{c}: {t}." for c, t in pairs))
        self.play(FadeIn(rt, shift=UP * 0.2), run_time=0.5)
        self.play(LaggedStart(*[FadeIn(r, shift=RIGHT * 0.15) for r in rows], lag_ratio=0.35), run_time=1.8)
        self.wait(1.5)
        self.narrate(your_turn)
        self.play(FadeIn(nxt, shift=UP * 0.15), run_time=0.5)
        self.wait(max(2.5, self.voice_left() + 1.2))
