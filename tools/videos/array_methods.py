from kj import *

CODE = [
    "const scores = [4, 9, 2, 7];",
    "const doubled = scores.map((s) => s * 2);",
    "const big = scores.filter((s) => s > 5);",
    "const total = scores.reduce((sum, s) => sum + s, 0);",
]
COLORS = {"const": KEY, ".map": FUNC, ".filter": FUNC, ".reduce": FUNC, "=>": KEY,
          "4": NUM, "9": NUM, "2": NUM, "7": NUM, "5": NUM, "0": NUM}
SCORES = [4, 9, 2, 7]
ROW_Y = -1.35


class ArrayMethods(KJScene):
    def box(self, x, value=None, color=NUM, stroke=LINE):
        b = card(0.9, 0.78, r=0.12, sw=2, stroke=stroke).move_to([x, ROW_Y, 0])
        if value is None:
            return VGroup(b)
        return VGroup(b, mono(str(value), 28, color).move_to(b))

    def construct(self):
        self.title_card("JAVASCRIPT · ARRAY METHODS", "map, filter and reduce",
                        "Three methods that call your function once for every item.")

        self.code_panel(CODE, COLORS, center=0, width=12.8, top_y=3.4, size=22, step=0.5)
        self.show_code(extra=[self.cap_box])

        # ---- the scores array ----
        self.focus([0])
        src_x = [-5.85, -4.85, -3.85, -2.85]
        src_label = mono("scores", 24, MUTED).move_to([-4.35, ROW_Y + 0.85, 0])
        src = VGroup(*[self.box(x, v) for x, v in zip(src_x, SCORES)])
        self.play(FadeIn(src_label), LaggedStart(*[FadeIn(b, shift=DOWN * 0.15) for b in src], lag_ratio=0.2), run_time=1.0)
        self.caption("scores is an array of 4 numbers.", 1.4)

        machine = card(4.2, 1.7, r=0.24, sw=2.5).move_to([0, ROW_Y, 0])
        fn = mono("", 22, FUNC)
        work = mono("", 26, INK)
        self.play(FadeIn(machine), run_time=0.4)

        out_x = [2.85, 3.85, 4.85, 5.85]

        def set_machine(fn_text):
            nonlocal fn
            new = mono(fn_text, 22, FUNC).move_to(machine).align_to(machine, UP).shift(DOWN * 0.22)
            self.play(Transform(fn, new) if len(fn) else FadeIn(new), run_time=0.4)
            if not len(fn):
                fn = new

        def show_work(text, color=INK, rt=0.35):
            nonlocal work
            new = mono(text, 26, color).move_to(machine).shift(DOWN * 0.25)
            self.play(Transform(work, new) if len(work) else FadeIn(new), run_time=rt)
            if not len(work):
                work = new

        def feed(k, rt):
            item = src[k][1].copy()
            self.play(item.animate.move_to(machine.get_center() + LEFT * 1.55 + DOWN * 0.25), src[k][0].animate.set_stroke(GOLD, 2.5), run_time=rt)
            return item

        # ---- map ----
        self.focus([1], "(s) => s * 2")
        set_machine("(s) => s * 2")
        self.caption("map calls this function for every item and keeps what it returns.", 1.0)
        out_label = mono("doubled", 24, MUTED).move_to([4.35, ROW_Y + 0.85, 0])
        slots = VGroup(*[self.box(x) for x in out_x])
        self.play(FadeIn(out_label), FadeIn(slots), run_time=0.5)
        results = VGroup()
        for k, v in enumerate(SCORES):
            slow = k == 0
            rt = 0.6 if slow else 0.35
            item = feed(k, rt)
            show_work(f"{v} * 2 = {v * 2}", rt=rt)
            res = mono(str(v * 2), 28, NUM).move_to(work.get_right() + LEFT * 0.25)
            self.add(res)
            self.play(FadeOut(item), res.animate.move_to(slots[k]), src[k][0].animate.set_stroke(LINE, 2), slots[k][0].animate.set_stroke(MINT, 2), run_time=rt + 0.1)
            results.add(res)
            if slow:
                self.caption("4 goes in, the function returns 8, and 8 goes into the new array.", 1.6)
        self.caption("doubled is a new array, the same length. scores didn't change!", 2.4)

        # ---- filter ----
        self.play(FadeOut(results), FadeOut(slots), FadeOut(out_label), FadeOut(work), run_time=0.4)
        work = mono("", 26, INK)
        self.focus([2], "(s) => s > 5")
        set_machine("(s) => s > 5")
        self.caption("filter keeps an item only when the function returns true.", 1.0)
        out_label = mono("big", 24, MUTED).move_to([4.35, ROW_Y + 0.85, 0])
        self.play(FadeIn(out_label), run_time=0.3)
        kept = VGroup()
        for k, v in enumerate(SCORES):
            slow = k < 2
            rt = 0.55 if slow else 0.35
            item = feed(k, rt)
            ok = v > 5
            show_work(f"{v} > 5", rt=rt)
            verdict = mono("true" if ok else "false", 24, MINT if ok else ACCENT).next_to(work, RIGHT, buff=0.2)
            self.play(FadeIn(verdict, shift=UP * 0.1), run_time=0.3)
            if ok:
                spot = self.box(out_x[len(kept)], v, stroke=MINT)
                self.play(item.animate.move_to(spot), FadeIn(spot[0]), FadeOut(verdict), src[k][0].animate.set_stroke(LINE, 2), run_time=rt + 0.1)
                self.remove(item)
                self.add(spot)
                kept.add(spot)
            else:
                self.play(item.animate.shift(DOWN * 1.0).set_opacity(0), FadeOut(verdict), src[k][0].animate.set_stroke(LINE, 2), run_time=rt + 0.1)
            if k == 0:
                self.caption("4 > 5 is false, so 4 is left out.", 1.2)
            if k == 1:
                self.caption("9 > 5 is true, so 9 is kept.", 1.0)
        self.caption("Only 9 and 7 are bigger than 5, so big is [9, 7].", 2.2)

        # ---- reduce ----
        self.play(FadeOut(kept), FadeOut(out_label), FadeOut(work), run_time=0.4)
        work = mono("", 26, INK)
        self.focus([3], "(sum, s) => sum + s")
        set_machine("(sum, s) => sum + s")
        out_label = mono("sum", 24, MUTED).move_to([4.35, ROW_Y + 0.85, 0])
        sum_box = card(1.6, 0.9, r=0.14, sw=2.5, stroke=GOLD).move_to([4.35, ROW_Y, 0])
        sum_val = mono("0", 32, NUM).move_to(sum_box)
        self.play(FadeIn(out_label), FadeIn(sum_box), run_time=0.4)
        zero = part(self.lines[3], CODE[3].strip(), "0").copy()
        self.play(Transform(zero, sum_val), run_time=0.7)
        sum_val = zero
        self.caption("reduce boils the whole array down to one value. sum starts at 0.", 1.8)
        total = 0
        for k, v in enumerate(SCORES):
            slow = k == 0
            rt = 0.55 if slow else 0.35
            item = feed(k, rt)
            show_work(f"{total} + {v} = {total + v}", rt=rt)
            total += v
            new_val = mono(str(total), 32, NUM).move_to(sum_box)
            self.play(FadeOut(item), Transform(sum_val, new_val), sum_box.animate.set_stroke(MINT, 3), src[k][0].animate.set_stroke(LINE, 2), run_time=rt + 0.15)
            if slow:
                self.caption("Each turn, the function's answer becomes the new sum.", 1.4)
        self.focus(None)
        self.caption("4 + 9 + 2 + 7 = 22, so total is 22.", 2.4)

        self.recap([(".map(fn)", "changes every item (same length)"),
                    (".filter(fn)", "keeps items where fn returns true"),
                    (".reduce(fn, 0)", "combines everything into one value"),
                    ("scores", "is never changed by any of them")],
                   "Your turn: use filter to keep only the scores under 5.", split=-1.4, left=-6.0)
