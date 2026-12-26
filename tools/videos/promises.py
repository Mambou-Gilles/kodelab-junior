from kj import *

A = [
    'const p = fetch("https://api.game.com/player");',
    "console.log(p);",
]
B = [
    'const url = "https://api.game.com/player";',
    "async function load() {",
    "  try {",
    "    const res = await fetch(url);",
    "    const data = await res.json();",
    "    console.log(data.coins);",
    "  } catch (err) {",
    '    console.log("No internet!");',
    "  }",
    "}",
    "load();",
]
COLORS = {"const": KEY, "async": KEY, "function": KEY, "await": KEY, "try": KEY, "catch": KEY,
          "fetch": FUNC, "json": FUNC, "load": FUNC, "console": KEY, "log": FUNC, "coins": PROP,
          '"https://api.game.com/player"': STR, '"https://api.game.com/broken"': STR, '"No internet!"': STR}
RX = 3.95
STATES = {"pending": GOLD, "fulfilled": MINT, "rejected": ACCENT}


class Promises(KJScene):
    def ticket(self, title, y=1.45):
        box = card(4.9, 2.2, r=0.2).move_to([RX, y, 0])
        notch_l = Circle(radius=0.2, fill_color=BG, fill_opacity=1, stroke_color=LINE, stroke_width=1.5).move_to(box.get_left())
        notch_r = notch_l.copy().move_to(box.get_right())
        head = VGroup(sans("PROMISE", 16, MUTED, BOLD), mono(title, 18, INK)).arrange(RIGHT, buff=0.25)
        head.move_to(box.get_top() + DOWN * 0.35)
        dash = DashedLine(box.get_left() + RIGHT * 0.3 + UP * 0.3, box.get_right() + LEFT * 0.3 + UP * 0.3, color=LINE, dash_length=0.1)
        return VGroup(box, notch_l, notch_r, head, dash)

    def status(self, word, tk):
        t = mono(word, 20, BG, weight=BOLD)
        p = RoundedRectangle(width=t.width + 0.4, height=0.44, corner_radius=0.22, fill_color=STATES[word], fill_opacity=1, stroke_width=0)
        g = VGroup(p, t.move_to(p))
        return g.move_to(tk[0].get_center() + DOWN * 0.05 + LEFT * 1.25)

    def inside(self, words, tk, color=INK):
        t = mono(words, 20, color)
        return t.move_to(tk[0].get_center() + DOWN * 0.55)

    def console_box(self):
        box = card(4.9, 1.05, r=0.14).move_to([RX, -1.95, 0])
        lab = sans("Console", 16, MUTED).next_to(box, UP, buff=0.08).align_to(box, LEFT)
        return VGroup(box, lab)

    def out_line(self, text, k, color=INK):
        return mono(text, 20, color).move_to(self.con[0].get_top() + DOWN * (0.32 + 0.38 * k)).align_to(self.con[0], LEFT).shift(RIGHT * 0.3)

    def wait_dots(self, tk, cycles=2):
        dots = VGroup(*[Dot(radius=0.07, color=GOLD) for _ in range(3)]).arrange(RIGHT, buff=0.15)
        dots.move_to(tk[0].get_center() + DOWN * 0.05 + RIGHT * 1.0)
        self.play(FadeIn(dots), run_time=0.2)
        for _ in range(cycles):
            self.play(LaggedStart(*[d.animate(rate_func=there_and_back).shift(UP * 0.15) for d in dots], lag_ratio=0.25), run_time=0.6)
        return dots

    def construct(self):
        self.title_card("JAVASCRIPT · PROMISES", "A promise is a ticket for later",
                        "It's pending first. Then it's fulfilled, or rejected.")

        self.code_panel(A, COLORS, center=-3.2, width=7.7, top_y=3.0, size=18, step=0.5, label="JavaScript")
        self.show_code(extra=[self.cap_box])
        self.con = self.console_box()

        # ---- a ticket, not the answer ----
        self.focus([0], "fetch")
        tk = self.ticket("/player")
        st = self.status("pending", tk)
        self.play(FadeIn(tk, shift=UP * 0.2), run_time=0.6)
        self.play(FadeIn(st), run_time=0.3)
        self.caption("Asking a server takes time, so fetch can't hand you the answer straight away.", 0.2)
        self.caption("It gives you a promise: a ticket that says I'll have your answer later.", 0.4)
        self.focus([1], "console.log(p)")
        self.play(FadeIn(self.con), run_time=0.3)
        o1 = self.out_line("Promise { <pending> }", 0)
        self.play(FadeIn(o1), run_time=0.4)
        self.caption("Print it now and you only see the ticket, still pending.", 1.0)

        # ---- the three states ----
        trio = VGroup(*[self.status(w, tk) for w in STATES]).arrange(RIGHT, buff=0.3).move_to([RX, -0.35, 0])
        arrows = VGroup(Arrow(trio[0].get_right(), trio[1].get_left(), buff=0.05, color=MUTED, stroke_width=3, tip_length=0.15),
                        sans("or", 20, MUTED).move_to((trio[1].get_right() + trio[2].get_left()) / 2))
        self.play(FadeIn(trio[0]), run_time=0.3)
        self.caption("Every promise starts pending. Later it becomes fulfilled, with your answer...", 0.2)
        self.play(GrowArrow(arrows[0]), FadeIn(trio[1]), run_time=0.5)
        self.caption("...or rejected, if something went wrong, like no internet.", 0.2)
        self.play(FadeIn(arrows[1]), FadeIn(trio[2]), run_time=0.5)
        self.wait(1.0)
        self.play(FadeOut(VGroup(trio, arrows, o1, tk, st)), run_time=0.4)

        # ---- await ----
        self.play(FadeOut(VGroup(self.code_card, self.code_label, self.lines)), FadeOut(self.hl), FadeOut(self.mark), run_time=0.4)
        self.mark = None
        self.code_panel(B, COLORS, center=-3.2, width=7.7, top_y=3.0, size=18, step=0.42, label="JavaScript")
        self.show_code()

        def run(fails):
            self.focus([10], "load()")
            self.play(Indicate(self.lines[10], color=GOLD, scale_factor=1.05), run_time=0.4)
            self.focus([3], "await fetch(url)")
            tk = self.ticket("/broken" if fails else "/player")
            st = self.status("pending", tk)
            self.play(FadeIn(tk, shift=UP * 0.2), FadeIn(st), run_time=0.5)
            if not fails:
                self.caption("await means: wait here until the ticket is ready.", 0.2)
            dots = self.wait_dots(tk, 2 if fails else 3)
            if fails:
                st2 = self.status("rejected", tk)
                inn = self.inside("Failed to fetch", tk, ACCENT)
                self.play(FadeOut(dots), Transform(st, st2), FadeIn(inn), tk[0].animate.set_stroke(ACCENT, 2), run_time=0.5)
                return tk, st, inn
            st2 = self.status("fulfilled", tk)
            inn = self.inside("a Response", tk, MINT)
            self.play(FadeOut(dots), Transform(st, st2), FadeIn(inn), tk[0].animate.set_stroke(MINT, 2), run_time=0.5)
            self.caption("Fulfilled! await hands you what's inside, and res gets the response.", 0.4)
            self.focus([4], "await res.json()")
            self.caption("res.json() is another ticket. await waits for that one too.", 0.2)
            st3 = self.status("pending", tk)
            self.play(Transform(st, st3), FadeOut(inn), tk[0].animate.set_stroke(LINE, 1.5),
                      Transform(tk[3][1], mono(".json()", 18, INK).move_to(tk[3][1]).align_to(tk[3][1], LEFT)), run_time=0.4)
            dots = self.wait_dots(tk, 1)
            inn = self.inside("{ coins: 120 }", tk, MINT)
            self.play(FadeOut(dots), Transform(st, self.status("fulfilled", tk)), FadeIn(inn), tk[0].animate.set_stroke(MINT, 2), run_time=0.5)
            self.focus([5], "data.coins")
            o = self.out_line("120", 0)
            self.play(FadeIn(o), run_time=0.4)
            self.caption("Now data is a real object, and data.coins prints 120.", 1.0)
            return tk, st, inn, o

        self.play(FadeIn(self.con), run_time=0.3)
        tk, st, inn, o = run(False)
        self.play(FadeOut(VGroup(tk, st, inn, o)), run_time=0.4)

        # ---- a rejected ticket ----
        self.focus([0], "player")
        self.swap_line(0, 'const url = "https://api.game.com/broken";', COLORS)
        self.focus([0], "broken")
        self.caption("Now let's ask an address that fails, like a phone with no internet.", 0.4)
        tk, st, inn = run(True)
        self.caption("Rejected! The ticket can't give an answer, so await throws an error.", 0.2)
        self.play(Indicate(self.lines[4], color=MUTED, scale_factor=1.0), Indicate(self.lines[5], color=MUTED, scale_factor=1.0), run_time=0.5)
        self.focus([6, 7], "catch")
        o2 = self.out_line("No internet!", 1, ACCENT)
        self.play(FadeIn(o2), run_time=0.4)
        self.caption("The rest of try is skipped, and catch runs instead. No crash!", 1.4)
        self.focus(None)
        self.caption("Older code uses .then() and .catch() on the ticket. They do the same job.", 1.6)

        self.recap([("fetch(url)", "gives a promise: a ticket"),
                    ("pending", "the answer isn't here yet"),
                    ("fulfilled / rejected", "it worked / it failed"),
                    ("await", "waits, then gives you the answer"),
                    ("try / catch", "handles a rejected promise")],
                   "Your turn: ask /weather?city=Atlantis and show a friendly message.", code_size=24, split=-0.2)
