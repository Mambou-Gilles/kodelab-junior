from manim import *

# Kodelab Junior night colours
BG, CARD, LINE = "#1f2023", "#292b2f", "#43464c"
INK, MUTED = "#eef0f2", "#9aa0a8"
ACCENT, MINT, GOLD = "#ef5246", "#3ccf91", "#f2c14e"
KEY, FUNC, STR, NUM = "#c792ea", "#82aaff", "#ecc48d", "#f78c6c"
SANS, MONO = "Inter", "DejaVu Sans Mono"

config.background_color = BG
config.pixel_width, config.pixel_height, config.frame_rate = 1920, 1080, 30

ROBOTS = ["Bolt", "Nova", "Zip"]
CODE = [
    'const robots = ["Bolt", "Nova", "Zip"];',
    "for (let i = 0; i < robots.length; i++) {",
    "  console.log(robots[i]);",
    "}",
]
COLORS = {"const": KEY, "for": KEY, "let": KEY, '"Bolt"': STR, '"Nova"': STR, '"Zip"': STR,
          "console": FUNC, ".log": FUNC, "0": NUM, ".length": FUNC}


def mono(s, size=26, color=INK, **kw):
    return Text(s, font=MONO, font_size=size, color=color, **kw)


def sans(s, size=30, color=INK, weight=NORMAL):
    return Text(s, font=SANS, font_size=size, color=color, weight=weight)


def part(text, line, sub):
    """The characters of `sub` inside a Text made from `line` (Text drops spaces)."""
    flat, key = line.replace(" ", ""), sub.replace(" ", "")
    i = flat.find(key)
    return text[i:i + len(key)]


from voice import Narrated


class _LoopBase(Scene):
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

    def focus(self, n, sub=None):
        """Light up code line n (and a part of it)."""
        bar = self.bars[n]
        anims = [self.hl.animate.move_to([self.hl.get_x(), bar.get_y(), 0]).set_fill(GOLD, 0.13)]
        if sub:
            box = SurroundingRectangle(part(self.lines[n], CODE[n].strip(), sub), color=GOLD, buff=0.07, corner_radius=0.06, stroke_width=3)
            anims.append(Transform(self.mark, box) if self.mark_on else Create(box))
            if not self.mark_on:
                self.mark = box
            self.mark_on = True
        elif self.mark_on:
            anims.append(FadeOut(self.mark))
            self.mark_on = False
        self.play(*anims, run_time=0.45)

    def construct(self):
        self.cap, self.mark, self.mark_on = None, None, False

        # ---- Title ----
        tag = sans("JAVASCRIPT · LOOPS", 26, ACCENT, BOLD)
        title = sans("A for loop visits every robot", 58, INK, BOLD)
        sub = sans("Watch the loop step through an array, one item at a time.", 30, MUTED)
        VGroup(tag, title, sub).arrange(DOWN, buff=0.35)
        self.narrate("A for loop visits every robot. Watch the loop step through an array, one item at a time.")
        self.play(FadeIn(tag, shift=UP * 0.2), FadeIn(title, shift=UP * 0.2), run_time=0.8)
        self.play(FadeIn(sub), run_time=0.6)
        self.wait(max(1.6, self.audio_end - self.renderer.time))
        self.play(FadeOut(VGroup(tag, title, sub)), run_time=0.5)

        # ---- Layout ----
        code_card = RoundedRectangle(width=7.3, height=2.75, corner_radius=0.22, fill_color=CARD, fill_opacity=1, stroke_color=LINE, stroke_width=1.5)
        code_card.move_to([-3.35, 1.75, 0])
        code_label = sans("Your code", 20, MUTED).next_to(code_card, UP, buff=0.12).align_to(code_card, LEFT).shift(RIGHT * 0.15)
        self.lines = VGroup()
        for n, src in enumerate(CODE):
            t = mono(src.strip(), 20, t2c=COLORS)
            t.move_to([0, 2.65 - n * 0.6, 0]).align_to(code_card, LEFT).shift(RIGHT * (0.35 + (0.5 if src.startswith("  ") else 0)))
            self.lines.add(t)
        self.bars = [Rectangle(width=7.1, height=0.5).move_to([code_card.get_x(), l.get_y(), 0]) for l in self.lines]
        self.hl = RoundedRectangle(width=7.1, height=0.5, corner_radius=0.08, fill_color=GOLD, fill_opacity=0.1, stroke_width=0)
        self.hl.move_to(self.bars[0]).set_fill(GOLD, 0)

        con_card = RoundedRectangle(width=7.3, height=2.35, corner_radius=0.22, fill_color="#161719", fill_opacity=1, stroke_color=LINE, stroke_width=1.5)
        con_card.move_to([-3.35, -1.35, 0])
        con_label = sans("Console", 20, MUTED).next_to(con_card, UP, buff=0.12).align_to(con_card, LEFT).shift(RIGHT * 0.15)

        self.cap_box = RoundedRectangle(width=13.4, height=0.9, corner_radius=0.2, fill_color=CARD, fill_opacity=1, stroke_color=LINE, stroke_width=1)
        self.cap_box.move_to([0, -3.35, 0])

        self.play(FadeIn(code_card), FadeIn(code_label), FadeIn(con_card), FadeIn(con_label), FadeIn(self.cap_box), run_time=0.6)
        self.add(self.hl)
        self.play(LaggedStart(*[FadeIn(l, shift=RIGHT * 0.1) for l in self.lines], lag_ratio=0.25), run_time=1.2)

        # ---- The array ----
        self.focus(0)
        arr_label = mono("robots", 24, MUTED).move_to([1.95, 3.0, 0])
        boxes, names, idxs = VGroup(), VGroup(), VGroup()
        for k, name in enumerate(ROBOTS):
            b = RoundedRectangle(width=1.65, height=1.0, corner_radius=0.14, fill_color=CARD, fill_opacity=1, stroke_color=LINE, stroke_width=2)
            b.move_to([1.95 + k * 1.85, 2.15, 0])
            boxes.add(b)
            names.add(mono(f'"{name}"', 24, STR).move_to(b))
            idxs.add(mono(str(k), 24, MUTED).next_to(b, DOWN, buff=0.18))
        idx_word = sans("index", 20, MUTED).next_to(idxs, DOWN, buff=0.12)
        self.play(FadeIn(arr_label), LaggedStart(*[FadeIn(VGroup(b, n), shift=DOWN * 0.15) for b, n in zip(boxes, names)], lag_ratio=0.3), run_time=1.2)
        self.play(LaggedStart(*[FadeIn(i, shift=UP * 0.1) for i in idxs], lag_ratio=0.3), FadeIn(idx_word), run_time=0.9)
        self.caption("An array keeps things in order. Each item has an index, and it starts at 0.", 2.6)
        length = mono("robots.length is 3", 22, MUTED).move_to([0, 3.0, 0]).align_to(boxes[2], RIGHT)
        self.play(FadeIn(length, shift=UP * 0.1), run_time=0.5)
        self.caption("There are 3 robots, so robots.length is 3.", 1.8)

        # ---- i and the check ----
        self.focus(1, "let i = 0")
        i_label = mono("i", 30, INK).move_to([1.5, -0.55, 0])
        i_box = RoundedRectangle(width=1.1, height=0.9, corner_radius=0.14, fill_color=CARD, fill_opacity=1, stroke_color=GOLD, stroke_width=2.5).next_to(i_label, RIGHT, buff=0.3)
        i_val = mono("0", 34, NUM).move_to(i_box)
        self.play(FadeIn(i_label), Create(i_box), FadeIn(i_val, scale=1.4), run_time=0.8)
        self.caption("The loop starts by making a counter: i = 0.", 1.8)

        pointer = Triangle(fill_color=ACCENT, fill_opacity=1, stroke_width=0).scale(0.16).next_to(idxs[0], DOWN, buff=0.08)
        pointer.shift(DOWN * 0.42)  # below the word "index"
        ptr_word = mono("robots[i]", 22, ACCENT).next_to(pointer, DOWN, buff=0.08)

        check = VGroup()
        printed = VGroup()

        def turn(k, slow):
            nonlocal check
            # 1. the check
            self.focus(1, "i < robots.length")
            new_check = VGroup(mono(f"{k} < 3", 30, INK), mono("→ true", 30, MINT)).arrange(RIGHT, buff=0.25).next_to(i_box, RIGHT, buff=0.6)
            self.play(ReplacementTransform(check, new_check) if len(check) else FadeIn(new_check, shift=LEFT * 0.1), run_time=0.5)
            check = new_check
            if slow:
                self.caption("Before each turn it checks: is i less than robots.length?", 2.2)
                self.caption(f"{k} < 3 is true, so the code inside the loop runs.", 1.6)
            # 2. run the body
            self.focus(2, "robots[i]")
            target = pointer.copy().next_to(idxs[k], DOWN, buff=0.08).shift(DOWN * 0.42)
            word_target = ptr_word.copy().next_to(target, DOWN, buff=0.08)
            anims = [boxes[k].animate.set_stroke(ACCENT, 3).set_fill("#3a2a2a", 1)]
            if k > 0:
                anims.append(boxes[k - 1].animate.set_stroke(LINE, 2).set_fill(CARD, 1))
            if k == 0:
                self.play(FadeIn(pointer, shift=UP * 0.1), FadeIn(ptr_word), *anims, run_time=0.6)
            else:
                self.play(pointer.animate.move_to(target), ptr_word.animate.move_to(word_target), *anims, run_time=0.6)
            if slow:
                self.caption(f'i is {k}, so robots[i] means robots[{k}], which is "{ROBOTS[k]}".', 2.2)
            out = mono(ROBOTS[k], 28, INK).move_to([con_card.get_left()[0] + 0.45, 0.25 - 0.55 * k - 0.85, 0], aligned_edge=LEFT)
            out.align_to(con_card, LEFT).shift(RIGHT * 0.4)
            self.play(TransformFromCopy(names[k], out), run_time=0.8)
            printed.add(out)
            if slow:
                self.caption("console.log prints it in the console.", 1.4)
            # 3. i++
            self.focus(1, "i++")
            new_val = mono(str(k + 1), 34, NUM).move_to(i_box)
            self.play(FadeOut(i_val, shift=UP * 0.3), FadeIn(new_val, shift=UP * 0.3), Indicate(i_box, color=GOLD, scale_factor=1.12), run_time=0.6)
            return new_val

        i_val = turn(0, True)
        self.caption("i++ adds 1 to i. Then the loop goes back up to check again.", 2.2)
        self.caption("Same steps for every robot: check, run the code, add 1.")
        i_val = turn(1, False)
        self.wait(0.3)
        i_val = turn(2, False)
        self.wait(0.4)

        # ---- the end ----
        self.focus(1, "i < robots.length")
        stop = VGroup(mono("3 < 3", 30, INK), mono("→ false", 30, ACCENT)).arrange(RIGHT, buff=0.25).next_to(i_box, RIGHT, buff=0.6)
        self.play(ReplacementTransform(check, stop), FadeOut(pointer), FadeOut(ptr_word), boxes[2].animate.set_stroke(LINE, 2).set_fill(CARD, 1), run_time=0.6)
        self.caption("Now i is 3. 3 < 3 is false, so the loop stops.", 2.4)
        self.focus(3)
        self.play(self.hl.animate.set_fill(GOLD, 0), *[b.animate.set_stroke(MINT, 2.5) for b in boxes], run_time=0.6)
        self.caption("Every robot was visited once, in order. That's a loop over an array!", 2.8)

        # ---- recap ----
        everything = Group(*self.mobjects)
        self.play(FadeOut(everything), run_time=0.6)
        rt = sans("Remember", 48, INK, BOLD)
        pairs = [("let i = 0", "start at the first index"),
                 ("i < robots.length", "keep going while there are items left"),
                 ("i++", "move on to the next item"),
                 ("robots[i]", "the item you're on right now")]
        rows = VGroup()
        for n, (c, t) in enumerate(pairs):
            code = mono(c, 30, GOLD).move_to([0, -n * 0.75, 0]).align_to([-5.6, 0, 0], LEFT)
            words = sans(t, 30, INK).move_to([0, -n * 0.75, 0]).align_to([-0.9, 0, 0], LEFT)
            rows.add(VGroup(code, words))
        rows.move_to(ORIGIN)
        nxt = sans("Your turn: print every robot's name in capitals.", 30, ACCENT, BOLD)
        VGroup(rt, rows, nxt).arrange(DOWN, buff=0.6)
        self.narrate("Remember. Let i equal zero: start at the first index. i is less than robots dot length: keep going while there are items left. i plus plus: move on to the next item. And robots at index i is the item you are on right now.")
        self.play(FadeIn(rt, shift=UP * 0.2), run_time=0.5)
        self.play(LaggedStart(*[FadeIn(r, shift=RIGHT * 0.15) for r in rows], lag_ratio=0.35), run_time=1.8)
        self.wait(1.2)
        self.narrate("Your turn: print every robot's name in capitals.")
        self.play(FadeIn(nxt, shift=UP * 0.15), run_time=0.5)
        self.finish_voice(1.5)


class LoopOverArrayVoice(Narrated, _LoopBase):
    pass
