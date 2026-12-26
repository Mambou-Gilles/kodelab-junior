from kj import *

WHEN = "#ffcb6b"
CODE = [
    "function cheer(name) {",
    '  console.log("Go " + name + "!");',
    "}",
    "function startRace(name, whenDone) {",
    '  console.log(name + " is racing...");',
    "  whenDone(name);",
    "}",
    'startRace("Bolt", cheer);',
]
COLORS = {"function": KEY, "cheer": FUNC, "startRace": FUNC, "console": FUNC, ".log": FUNC,
          '"Go "': STR, '"!"': STR, '" is racing..."': STR, '"Bolt"': STR, "whenDone": WHEN}


class Callbacks(KJScene):
    def chip(self, word, color=FUNC, fill="#22304a"):
        c = card(2.0, 0.62, fill=fill, stroke=color, r=0.14, sw=2)
        return VGroup(c, mono(word, 22, color).move_to(c))

    def construct(self):
        self.title_card("JAVASCRIPT · CALLBACKS", "A callback is a function you hand over",
                        "Another function keeps it, then calls it back at the right moment.")

        self.code_panel(CODE, COLORS, center=-3.35, width=7.3, top_y=3.3, step=0.45)
        con = card(7.3, 1.3, fill="#161719", r=0.22).move_to([-3.35, -2.0, 0])
        con_label = sans("Console", 20, MUTED).next_to(con, UP, buff=0.08).align_to(con, LEFT).shift(RIGHT * 0.15)
        self.show_code(extra=[con, con_label, self.cap_box])
        out_y = [con.get_y() + 0.3, con.get_y() - 0.25]

        def say(k, words, color=INK):
            t = mono(words, 24, color)
            if t.width > con.width - 0.7:
                t.scale_to_fit_width(con.width - 0.7)
            t.move_to([0, out_y[k], 0]).align_to(con, LEFT).shift(RIGHT * 0.4)
            return t

        # ---- cheer: a function card ----
        self.focus([0, 2])
        cx = 3.65
        cheer = card(4.9, 0.95, r=0.18, sw=2).move_to([cx, 2.75, 0])
        cheer_t = VGroup(mono("cheer(name)", 24, FUNC), sans('prints "Go …!"', 20, MUTED)).arrange(RIGHT, buff=0.35).move_to(cheer)
        self.play(FadeIn(cheer, shift=DOWN * 0.1), FadeIn(cheer_t), run_time=0.6)
        self.caption("cheer is a function. Functions are values, so you can hand them around.", 2.4)

        # ---- startRace: a machine with two slots ----
        self.focus([3, 6])
        machine = card(5.0, 1.55, r=0.24, sw=2.5).move_to([cx, -0.45, 0])
        m_name = mono("startRace", 24, FUNC).move_to(machine).align_to(machine, UP).shift(DOWN * 0.2)
        status = sans("waiting to be called…", 22, MUTED).move_to(machine).shift(DOWN * 0.25)
        s_name = card(1.6, 0.68, fill=BG, r=0.12, sw=2).move_to([cx - 1.45, 1.05, 0])
        s_when = card(2.3, 0.68, fill=BG, r=0.12, sw=2).move_to([cx + 1.1, 1.05, 0])
        l_name = mono("name", 20, MUTED).next_to(s_name, UP, buff=0.08)
        l_when = mono("whenDone", 20, WHEN).next_to(s_when, UP, buff=0.08)
        self.play(FadeIn(machine), FadeIn(m_name), FadeIn(status), FadeIn(s_name), FadeIn(s_when), FadeIn(l_name), FadeIn(l_when), run_time=0.8)
        self.caption("startRace has a parameter called whenDone. It expects a function.", 2.4)

        # ---- the call ----
        call = CODE[7].strip()
        self.focus([7], "cheer")
        self.caption("Look: cheer has no (). We hand over the function itself, without running it.", 2.6)
        bolt = part(self.lines[7], call, '"Bolt"').copy()
        bolt_t = mono('"Bolt"', 22, STR).move_to(s_name)
        chip = self.chip("cheer").move_to(s_when)
        flying = part(self.lines[7], call, "cheer").copy()
        self.play(Transform(bolt, bolt_t), s_name.animate.set_stroke(GOLD, 2.5), run_time=0.7)
        self.play(Transform(flying, chip), s_when.animate.set_stroke(GOLD, 2.5), cheer.animate.set_stroke(FUNC, 3), run_time=0.9)
        self.caption("startRace now holds the cheer function in whenDone, ready for later.", 2.2)

        # ---- run startRace's body ----
        self.focus([4])
        self.play(machine.animate.set_stroke(GOLD, 3), Transform(status, sans("running…", 22, GOLD).move_to(status)), run_time=0.5)
        o1 = say(0, "Bolt is racing...")
        self.play(FadeIn(o1, shift=RIGHT * 0.2), run_time=0.6)
        self.wait(0.6)

        # ---- whenDone(name): the call back ----
        self.focus([5], "whenDone(name)")
        self.play(Transform(status, sans("calling whenDone…", 22, GOLD).move_to(status)), flying.animate.set_stroke(ACCENT), run_time=0.5)
        back = CurvedArrow(s_when.get_right() + RIGHT * 0.05, cheer.get_right() + DOWN * 0.1 + RIGHT * 0.05, angle=PI * 0.7, color=ACCENT, stroke_width=3)
        self.play(Create(back), cheer.animate.set_stroke(GOLD, 3), run_time=0.7)
        self.caption("whenDone(name) calls the function back. That's why it's called a callback!", 1.0)
        self.focus([0, 2])
        nm = mono('"Bolt"', 20, STR).move_to(s_name)
        self.play(nm.animate.move_to(cheer.get_bottom() + UP * 0.25 + RIGHT * 1.3).set_opacity(0), run_time=0.7)
        o2 = say(1, "Go Bolt!", MINT)
        self.focus([1])
        self.play(FadeIn(o2, shift=RIGHT * 0.2), run_time=0.6)
        self.wait(1.6)

        # ---- the common mistake ----
        self.focus(None)
        self.play(FadeOut(o1), FadeOut(o2), FadeOut(back), FadeOut(bolt), FadeOut(flying),
                  s_name.animate.set_stroke(LINE, 2), s_when.animate.set_stroke(LINE, 2),
                  machine.animate.set_stroke(LINE, 2.5), cheer.animate.set_stroke(LINE, 2),
                  Transform(status, sans("waiting to be called…", 22, MUTED).move_to(status)), run_time=0.6)
        self.caption("A very common mistake: adding () after cheer.", 0.6)
        self.swap_line(7, 'startRace("Bolt", cheer());', COLORS)
        bad = CODE[7].strip()
        self.focus([7], "cheer()")
        self.play(cheer.animate.set_stroke(ACCENT, 3), run_time=0.4)
        m1 = say(0, "Go undefined!", MINT)
        self.play(FadeIn(m1, shift=RIGHT * 0.2), run_time=0.6)
        self.caption("With (), cheer runs right now, too early, with no name.", 2.2)
        und = self.chip("undefined", MUTED, BG).move_to(s_when)
        self.play(FadeIn(und, scale=0.8), run_time=0.6)
        self.caption("startRace gets cheer's answer (undefined), not the function.", 2.0)
        self.focus([5], "whenDone(name)")
        m2 = say(1, "TypeError: whenDone is not a function", ACCENT)
        self.play(FadeIn(m2, shift=RIGHT * 0.2), Wiggle(und), run_time=0.8)
        self.caption("So whenDone(name) fails. Remember: hand over cheer, without ().", 2.6)

        # ---- callbacks everywhere ----
        self.play(FadeOut(Group(*self.mobjects)), run_time=0.6)
        self.cap = None
        head = sans("You've already met callbacks!", 44, INK, BOLD)
        rows = VGroup()
        for n, (c, t) in enumerate([('button.addEventListener("click", cheer);', "cheer runs on every click"),
                                    ("setTimeout(cheer, 1000);", "cheer runs after 1 second"),
                                    ("robots.forEach(cheer);", "cheer runs once for each robot")]):
            code = mono(c, 22, INK, t2c={"cheer": FUNC, '"click"': STR, "1000": NUM}).move_to([0, -n * 0.8, 0]).align_to([-6.6, 0, 0], LEFT)
            words = sans(t, 28, MUTED).move_to([0, -n * 0.8, 0]).align_to([1.2, 0, 0], LEFT)
            rows.add(VGroup(code, words))
        rows.move_to(ORIGIN)
        VGroup(head, rows).arrange(DOWN, buff=0.7)
        self.play(FadeIn(head, shift=UP * 0.2), run_time=0.5)
        self.play(LaggedStart(*[FadeIn(r, shift=RIGHT * 0.15) for r in rows], lag_ratio=0.4), run_time=1.6)
        self.wait(3.2)

        self.recap([('startRace("Bolt", cheer)', "hand over the function (no ())"),
                    ("whenDone(name)", "the other function calls it back"),
                    ("cheer()", "runs it right now, too early!"),
                    ("setTimeout(cheer, 1000)", "callbacks are everywhere")],
                   "Your turn: write repeat(times, action) that calls action that many times.", code_size=24, split=0.2)
