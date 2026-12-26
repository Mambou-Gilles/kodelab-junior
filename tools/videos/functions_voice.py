from manim import *

# Kodelab Junior night colours (same as the loop sample)
BG, CARD, LINE = "#1f2023", "#292b2f", "#43464c"
INK, MUTED = "#eef0f2", "#9aa0a8"
ACCENT, MINT, GOLD = "#ef5246", "#3ccf91", "#f2c14e"
KEY, FUNC, STR, NUM = "#c792ea", "#82aaff", "#ecc48d", "#f78c6c"
SANS, MONO = "Inter", "DejaVu Sans Mono"

config.background_color = BG
config.pixel_width, config.pixel_height, config.frame_rate = 1920, 1080, 30

CODE = [
    "function addPoints(score, bonus) {",
    "  const total = score + bonus;",
    "  return total;",
    "}",
    "",
    "const result = addPoints(10, 5);",
    "console.log(result);",
    "console.log(addPoints(7, 3));",
]
COLORS = {"function": KEY, "const": KEY, "return": KEY, "addPoints": FUNC, "console": FUNC, ".log": FUNC,
          "10": NUM, "5)": NUM, "7": NUM, "3)": NUM}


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
    return text[i:i + len(key)]


from voice import Narrated


class _FunctionsBase(Scene):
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

    def focus(self, rows, sub=None, run_time=0.45):
        """Light up code lines `rows` (a list), and box a part of the first one."""
        top, bottom = self.lines[rows[0]], self.lines[rows[-1]]
        h = top.get_y() - bottom.get_y() + 0.46
        target = RoundedRectangle(width=7.1, height=h, corner_radius=0.08, fill_color=GOLD, fill_opacity=0.13, stroke_width=0)
        target.move_to([self.hl.get_x(), (top.get_y() + bottom.get_y()) / 2, 0])
        anims = [Transform(self.hl, target)]
        if sub:
            box = SurroundingRectangle(part(self.lines[rows[0]], CODE[rows[0]].strip(), sub), color=GOLD, buff=0.07, corner_radius=0.06, stroke_width=3)
            if self.mark is not None:
                anims.append(Transform(self.mark, box))
            else:
                self.mark = box
                anims.append(Create(box))
        elif self.mark is not None:
            anims.append(FadeOut(self.mark))
            self.mark = None
        self.play(*anims, run_time=run_time)

    def slot_value(self, slot, value, color=NUM):
        return mono(str(value), 30, color).move_to(slot)

    def construct(self):
        self.cap, self.mark = None, None

        # ---- Title ----
        tag = sans("JAVASCRIPT · FUNCTIONS", 26, ACCENT, BOLD)
        title = sans("What happens when you call a function?", 54, INK, BOLD)
        sub = sans("Watch the values go in, the code run, and the answer come back.", 30, MUTED)
        VGroup(tag, title, sub).arrange(DOWN, buff=0.35)
        self.narrate("What happens when you call a function? Watch the values go in, the code run, and the answer come back.")
        self.play(FadeIn(tag, shift=UP * 0.2), FadeIn(title, shift=UP * 0.2), run_time=0.8)
        self.play(FadeIn(sub), run_time=0.6)
        self.wait(max(1.6, self.audio_end - self.renderer.time))
        self.play(FadeOut(VGroup(tag, title, sub)), run_time=0.5)

        # ---- Layout: code, console, caption ----
        code_card = RoundedRectangle(width=7.3, height=4.05, corner_radius=0.22, fill_color=CARD, fill_opacity=1, stroke_color=LINE, stroke_width=1.5)
        code_card.move_to([-3.35, 1.2, 0])
        code_label = sans("Your code", 20, MUTED).next_to(code_card, UP, buff=0.12).align_to(code_card, LEFT).shift(RIGHT * 0.15)
        self.lines = VGroup()
        for n, src in enumerate(CODE):
            if not src.strip():
                self.lines.add(Dot(radius=0.001, fill_opacity=0).move_to([-6.3, 2.85 - n * 0.47, 0]))
                continue
            t = mono(src.strip(), 20, t2c=COLORS)
            t.move_to([0, 2.85 - n * 0.47, 0]).align_to(code_card, LEFT).shift(RIGHT * (0.35 + (0.5 if src.startswith("  ") else 0)))
            self.lines.add(t)
        self.hl = RoundedRectangle(width=7.1, height=0.5, corner_radius=0.08, fill_color=GOLD, fill_opacity=0, stroke_width=0)
        self.hl.move_to([code_card.get_x(), self.lines[0].get_y(), 0])

        con_card = RoundedRectangle(width=7.3, height=1.35, corner_radius=0.22, fill_color="#161719", fill_opacity=1, stroke_color=LINE, stroke_width=1.5)
        con_card.move_to([-3.35, -2.1, 0])
        con_label = sans("Console", 20, MUTED).next_to(con_card, UP, buff=0.1).align_to(con_card, LEFT).shift(RIGHT * 0.15)

        self.cap_box = RoundedRectangle(width=13.4, height=0.9, corner_radius=0.2, fill_color=CARD, fill_opacity=1, stroke_color=LINE, stroke_width=1)
        self.cap_box.move_to([0, -3.4, 0])

        self.play(FadeIn(code_card), FadeIn(code_label), FadeIn(con_card), FadeIn(con_label), FadeIn(self.cap_box), run_time=0.6)
        self.add(self.hl)
        self.play(LaggedStart(*[FadeIn(l, shift=RIGHT * 0.1) for l in self.lines], lag_ratio=0.15), run_time=1.3)

        # ---- The function machine ----
        self.focus([0, 3])
        mx = 3.65
        machine = RoundedRectangle(width=5.0, height=2.5, corner_radius=0.25, fill_color=CARD, fill_opacity=1, stroke_color=LINE, stroke_width=2.5).move_to([mx, 0.85, 0])
        m_name = mono("addPoints", 24, FUNC).move_to(machine).align_to(machine, UP).shift(DOWN * 0.2)
        slots, slot_names = VGroup(), VGroup()
        for k, name in enumerate(["score", "bonus"]):
            s = RoundedRectangle(width=1.4, height=0.75, corner_radius=0.12, fill_color=BG, fill_opacity=1, stroke_color=LINE, stroke_width=2).move_to([mx - 1.25 + k * 2.5, 2.85, 0])
            slots.add(s)
            slot_names.add(mono(name, 20, MUTED).next_to(s, LEFT, buff=0.15))
        funnels = VGroup(*[Arrow(s.get_bottom(), [s.get_x(), machine.get_top()[1], 0], buff=0.06, stroke_width=3, color=LINE, max_tip_length_to_length_ratio=0.35) for s in slots])
        inside = mono("total = score + bonus", 24, MUTED).move_to(machine).shift(UP * 0.05)
        waiting = sans("waiting to be called…", 22, MUTED).move_to(machine).shift(DOWN * 0.7)
        self.play(FadeIn(machine), FadeIn(m_name), LaggedStart(*[FadeIn(VGroup(s, n)) for s, n in zip(slots, slot_names)], lag_ratio=0.3), Create(funnels), run_time=1.1)
        self.play(FadeIn(inside), FadeIn(waiting), run_time=0.5)
        self.caption("A function is a recipe with a name. score and bonus are its parameters.", 2.6)
        self.caption("Making the function doesn't run it. Nothing happens yet!", 2.2)

        # result box (right, under the machine)
        res_label = mono("result", 24, INK).move_to([mx - 1.1, -1.4, 0])
        res_box = RoundedRectangle(width=1.4, height=0.8, corner_radius=0.12, fill_color=CARD, fill_opacity=1, stroke_color=LINE, stroke_width=2).next_to(res_label, RIGHT, buff=0.3)
        res_q = mono("?", 30, MUTED).move_to(res_box)

        # ---- The call ----
        call_line = CODE[5].strip()
        self.focus([5], "addPoints(10, 5)")
        self.play(FadeIn(res_label), FadeIn(res_box), FadeIn(res_q), run_time=0.5)
        self.caption("Now we call it, with the values 10 and 5. These are the arguments.", 2.2)
        v10 = part(self.lines[5], call_line, "10").copy()
        v5 = part(self.lines[5], call_line, "5", 0).copy()
        sv1, sv2 = self.slot_value(slots[0], 10), self.slot_value(slots[1], 5)
        self.play(FadeOut(waiting), machine.animate.set_stroke(GOLD, 3), run_time=0.5)
        self.focus([0], "(score, bonus)")
        self.caption("The computer jumps up to the function.")
        self.play(Transform(v10, sv1), slots[0].animate.set_stroke(GOLD, 2.5), run_time=0.8)
        self.play(Transform(v5, sv2), slots[1].animate.set_stroke(GOLD, 2.5), run_time=0.8)
        self.caption("The arguments fill the parameters in order: score gets 10, bonus gets 5.", 2.4)

        # ---- Run the body ----
        self.focus([1], "score + bonus")
        step1 = mono("total = 10 + 5", 26, INK).move_to(inside)
        self.play(Transform(inside, step1), run_time=0.6)
        step2 = mono("total = 15", 26, INK).move_to(inside)
        t2 = step2[-2:].copy().set_color(NUM)
        step2[-2:].set_color(NUM)
        self.wait(0.4)
        self.play(Transform(inside, step2), run_time=0.6)
        self.caption("The code inside runs: total = 10 + 5, which is 15.", 2.0)

        # ---- return ----
        self.focus([2], "return total")
        ret_tag = mono("return 15", 24, KEY).move_to(machine).shift(DOWN * 0.7)
        self.play(FadeIn(ret_tag, shift=DOWN * 0.1), run_time=0.5)
        self.caption("return sends the answer back to the place where the function was called.", 1.2)
        call_part = part(self.lines[5], call_line, "addPoints(10, 5)")
        bubble = RoundedRectangle(width=call_part.width + 0.2, height=0.46, corner_radius=0.1, fill_color="#3a3320", fill_opacity=1, stroke_color=GOLD, stroke_width=2.5).move_to(call_part)
        flying = mono("15", 26, NUM).move_to(ret_tag)
        self.focus([5], "addPoints(10, 5)")
        landed = mono("15", 22, NUM).move_to(bubble)
        self.play(flying.animate.move_to(bubble), run_time=0.9)
        self.play(FadeIn(bubble), FadeOut(flying), FadeIn(landed), run_time=0.4)
        self.caption("So addPoints(10, 5) becomes 15, and result gets 15.", 1.0)
        res_15 = mono("15", 30, NUM).move_to(res_box)
        self.play(TransformFromCopy(landed, res_15), FadeOut(res_q), res_box.animate.set_stroke(GOLD, 2.5), run_time=0.8)
        self.wait(1.2)

        # ---- console.log(result) ----
        self.play(FadeOut(bubble), FadeOut(landed), run_time=0.3)
        self.focus([6])
        out1 = mono("15", 28, INK).move_to(con_card).align_to(con_card, LEFT).shift(RIGHT * 0.4 + UP * 0.3)
        self.play(TransformFromCopy(res_15, out1), run_time=0.8)
        self.caption("console.log(result) prints 15.", 1.4)

        # ---- reuse: a second call ----
        reset = [
            FadeOut(v10), FadeOut(v5), FadeOut(ret_tag),
            slots[0].animate.set_stroke(LINE, 2), slots[1].animate.set_stroke(LINE, 2),
            Transform(inside, mono("total = score + bonus", 24, MUTED).move_to(machine).shift(UP * 0.05)),
        ]
        self.play(*reset, run_time=0.5)
        line7 = CODE[7].strip()
        self.focus([7], "addPoints(7, 3)")
        self.caption("Same function, new values. Watch it run again, faster:")
        a7 = part(self.lines[7], line7, "7").copy()
        a3 = part(self.lines[7], line7, "3").copy()
        self.play(Transform(a7, self.slot_value(slots[0], 7)), Transform(a3, self.slot_value(slots[1], 3)),
                  slots[0].animate.set_stroke(GOLD, 2.5), slots[1].animate.set_stroke(GOLD, 2.5), run_time=0.8)
        s3 = mono("total = 10", 26, INK).move_to(inside)
        s3[-2:].set_color(NUM)
        self.play(Transform(inside, mono("total = 7 + 3", 26, INK).move_to(inside)), run_time=0.5)
        self.play(Transform(inside, s3), run_time=0.5)
        r10 = mono("return 10", 24, KEY).move_to(machine).shift(DOWN * 0.7)
        self.play(FadeIn(r10, shift=DOWN * 0.1), run_time=0.4)
        out2 = mono("10", 28, INK).next_to(out1, DOWN, buff=0.2, aligned_edge=LEFT)
        fly2 = mono("10", 26, NUM).move_to(r10)
        self.play(fly2.animate.move_to(out2).set_color(INK), run_time=0.9)
        self.remove(fly2)
        self.add(out2)
        self.caption("Write it once, use it again and again. That's the power of functions!", 2.8)

        # ---- recap ----
        everything = Group(*self.mobjects)
        self.play(FadeOut(everything), run_time=0.6)
        rt = sans("Remember", 48, INK, BOLD)
        pairs = [("function addPoints(a, b)", "makes the recipe (nothing runs yet)"),
                 ("addPoints(10, 5)", "calls it: 10 goes to a, 5 goes to b"),
                 ("return total", "sends the answer back to the call"),
                 ("no return?", "you get undefined back")]
        rows = VGroup()
        for n, (c, t) in enumerate(pairs):
            code = mono(c, 26, GOLD).move_to([0, -n * 0.75, 0]).align_to([-6.4, 0, 0], LEFT)
            words = sans(t, 30, INK).move_to([0, -n * 0.75, 0]).align_to([0.1, 0, 0], LEFT)
            rows.add(VGroup(code, words))
        rows.move_to(ORIGIN)
        nxt = sans("Your turn: write double(n) that returns n * 2.", 30, ACCENT, BOLD)
        VGroup(rt, rows, nxt).arrange(DOWN, buff=0.6)
        self.narrate("Remember. " + " ".join(f"{c}: {t}." for c, t in pairs))
        self.play(FadeIn(rt, shift=UP * 0.2), run_time=0.5)
        self.play(LaggedStart(*[FadeIn(r, shift=RIGHT * 0.15) for r in rows], lag_ratio=0.35), run_time=1.8)
        self.wait(1.2)
        self.narrate("Your turn: write double of n, that returns n times 2.")
        self.play(FadeIn(nxt, shift=UP * 0.15), run_time=0.5)
        self.finish_voice(1.5)


class FunctionsVoice(Narrated, _FunctionsBase):
    pass
