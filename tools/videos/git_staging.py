from kj import *

ZX = (-4.6, 0.0, 4.6)      # zone centres
ZW, ZTOP, ZH = 4.4, 3.05, 3.15
FILE_Y = (1.65, 1.0, 0.35)


class GitStaging(KJScene):
    def zone(self, x, title, sub, color):
        box = card(ZW, ZH, r=0.2).move_to([x, ZTOP - ZH / 2, 0])
        t = sans(title, 26, color, BOLD).move_to([x, ZTOP - 0.35, 0])
        s = sans(sub, 18, MUTED).next_to(t, DOWN, buff=0.08)
        return VGroup(box, t, s)

    def file(self, name, state=None):
        box = RoundedRectangle(width=3.5, height=0.5, corner_radius=0.1, fill_color=BG, fill_opacity=1, stroke_color=LINE, stroke_width=1.5)
        icon = VGroup(Rectangle(width=0.2, height=0.26, fill_color=MUTED, fill_opacity=1, stroke_width=0))
        icon.move_to(box.get_left() + RIGHT * 0.3)
        t = mono(name, 18, INK).next_to(icon, RIGHT, buff=0.18)
        g = VGroup(box, icon, t)
        if state:
            g.add(self.state_tag(state, box))
        return g

    def state_tag(self, state, box):
        color = {"changed": GOLD, "new": ACCENT}[state]
        return sans(state, 15, color, BOLD).move_to(box.get_right() + LEFT * 0.55)

    def term(self):
        box = card(13.4, 1.75, fill="#17181b", r=0.18).move_to([0, -1.55, 0])
        lab = sans("Terminal", 16, MUTED).next_to(box, UP, buff=0.08).align_to(box, LEFT)
        return VGroup(box, lab)

    def type_cmd(self, cmd, out=(), wait=0.3):
        """Show one command and its output in the terminal (replacing what was there)."""
        self.catch_up()
        if getattr(self, "tlines", None) is not None:
            self.play(FadeOut(self.tlines), run_time=0.25)
        top = self.tbox[0].get_top()[1]
        left = self.tbox[0].get_left()[0] + 0.35
        prompt = mono("$", 22, MINT)
        c = mono(cmd, 22, INK, t2c={"git": FUNC})
        line = VGroup(prompt, c).arrange(RIGHT, buff=0.22)
        line.move_to([0, top - 0.38, 0]).align_to([left, 0, 0], LEFT)
        self.tlines = VGroup(line)
        self.add(prompt)
        self.play(AddTextLetterByLetter(c, time_per_char=0.035), run_time=max(0.4, 0.035 * len(cmd)))
        for k, (text, color) in enumerate(out):
            o = mono(text, 20, color).move_to([0, top - 0.85 - k * 0.38, 0]).align_to([left, 0, 0], LEFT)
            self.tlines.add(o)
        if out:
            self.play(FadeIn(VGroup(*self.tlines[1:])), run_time=0.3)
        self.wait(wait)

    def commit_dot(self, k, msg, cid):
        x = ZX[2] - 1.05 + k * 2.1
        dot = Circle(radius=0.26, fill_color=MINT, fill_opacity=1, stroke_width=0).move_to([x, 0.95, 0])
        i = mono(cid, 16, MUTED).next_to(dot, DOWN, buff=0.12)
        m = sans(msg, 16, INK).next_to(i, DOWN, buff=0.06)
        if m.width > 1.95:
            m.scale_to_fit_width(1.95)
        return VGroup(dot, i, m)

    def construct(self):
        self.title_card("GIT · ADD AND COMMIT", "Why do I need git add?",
                        "Git saves in two steps: pack the box, then send it.")

        zones = VGroup(self.zone(ZX[0], "Working folder", "your messy room", INK),
                       self.zone(ZX[1], "Staging area", "the box you're packing", GOLD),
                       self.zone(ZX[2], "Commits", "save points that stay", MINT))
        self.tbox = self.term()
        self.tlines = None
        self.play(LaggedStart(*[FadeIn(z, shift=UP * 0.15) for z in zones], lag_ratio=0.25), FadeIn(self.cap_box), run_time=1.2)
        self.caption("Git has three places for your work. Think of moving house.", 1.4)

        files = [self.file("index.html"), self.file("style.css")]
        for f, y in zip(files, FILE_Y):
            f.move_to([ZX[0], y - 0.35, 0])
        self.play(*[FadeIn(f, shift=RIGHT * 0.1) for f in files], FadeIn(self.tbox), run_time=0.6)
        self.caption("You edit files in your working folder, like moving things around your room.", 0.4)
        for f in files:
            tag = self.state_tag("changed", f[0])
            f.add(tag)
            self.play(FadeIn(tag, scale=0.7), f[0].animate.set_stroke(GOLD, 2), run_time=0.35)
        self.caption("You changed two files, but only index.html is finished.", 0.6)

        # ---- git add ----
        self.type_cmd("git add index.html")
        box = zones[1][0]
        staged = files[0].copy()
        self.play(staged.animate.move_to([ZX[1], FILE_Y[1] - 0.35, 0]), files[0].animate.set_opacity(0.35), run_time=0.8)
        self.play(staged[0].animate.set_stroke(GOLD, 2), run_time=0.2)
        self.caption("git add puts that change in the box. Nothing is saved yet: you're still packing.", 0.6)
        self.type_cmd("git status", [("Changes to be committed:   index.html", MINT), ("Changes not staged:        style.css", ACCENT)])
        self.caption("git status shows what's in the box in green, and what's left out in red.", 1.2)

        # ---- git commit ----
        self.type_cmd('git commit -m "Add the home page"', [("[main 3f9a2c1] Add the home page", INK), ("1 file changed", MUTED)])
        c1 = self.commit_dot(0, "Add the home page", "3f9a2c1")
        self.play(staged.animate.scale(0.3).move_to(c1[0]).set_opacity(0), FadeIn(c1[0], scale=0.4), run_time=0.8)
        self.remove(staged)
        self.play(FadeIn(c1[1]), FadeIn(c1[2]), FadeOut(files[0]), run_time=0.4)
        self.caption("git commit seals the box and sends it off as a save point, with a message.", 0.6)
        self.caption("The box is empty again. style.css is still waiting in your room.", 1.2)

        # ---- second round ----
        self.play(files[1].animate.move_to([ZX[0], FILE_Y[0] - 0.35, 0]), run_time=0.4)
        self.type_cmd("git add style.css", wait=0.1)
        staged = files[1].copy()
        self.play(staged.animate.move_to([ZX[1], FILE_Y[1] - 0.35, 0]), files[1].animate.set_opacity(0.35), run_time=0.7)
        self.type_cmd('git commit -m "Style the page"', [("[main 8d41e07] Style the page", INK), ("1 file changed", MUTED)], wait=0.1)
        c2 = self.commit_dot(1, "Style the page", "8d41e07")
        link = Line(c1[0].get_right(), c2[0].get_left(), color=MINT, stroke_width=4)
        self.play(staged.animate.scale(0.3).move_to(c2[0]).set_opacity(0), FadeIn(c2[0], scale=0.4), Create(link), run_time=0.8)
        self.remove(staged)
        self.play(FadeIn(c2[1]), FadeIn(c2[2]), FadeOut(files[1]), run_time=0.4)
        self.caption("Change, add, commit. Again and again. Each commit is a save point you can go back to.", 1.4)

        # ---- the classic mistake ----
        f3 = self.file("app.js", "changed").move_to([ZX[0], FILE_Y[0] - 0.35, 0])
        f3[0].set_stroke(GOLD, 2)
        self.play(FadeIn(f3, shift=RIGHT * 0.1), run_time=0.4)
        self.type_cmd('git commit -m "Add the game"', [("no changes added to commit", ACCENT)])
        self.play(Wiggle(zones[1][0], scale_value=1.03), run_time=0.7)
        self.caption("Forgot git add? Then the box is empty, and Git has nothing to save.", 1.0)
        self.type_cmd("git add .", wait=0.1)
        staged = f3.copy()
        self.play(staged.animate.move_to([ZX[1], FILE_Y[1] - 0.35, 0]), f3.animate.set_opacity(0.35), run_time=0.7)
        self.caption("git add with a dot packs every changed file at once.", 1.4)

        self.recap([("git status", "what's changed, what's in the box"),
                    ("git add file", "put a change in the box"),
                    ("git add .", "put every change in the box"),
                    ('git commit -m "..."', "save the box as a commit")],
                   "Your turn: change two files, but commit only one.", code_size=26, split=-0.4)
