from kj import *

MAIN_Y, BR_Y = 0.75, 2.1
CONFLICT = [
    ("<<<<<<< HEAD", ACCENT),
    ("<h1>Robo Arena</h1>", INK),
    ("=======", ACCENT),
    ("<h1>Robot Battle</h1>", INK),
    (">>>>>>> sound", ACCENT),
]


class GitBranches(KJScene):
    # ---- terminal (same as the staging clip) ----
    def term(self):
        box = card(13.4, 1.75, fill="#17181b", r=0.18).move_to([0, -1.55, 0])
        lab = sans("Terminal", 16, MUTED).next_to(box, UP, buff=0.08).align_to(box, LEFT)
        return VGroup(box, lab)

    def type_cmd(self, cmd, out=(), wait=0.3):
        self.catch_up()
        if self.tlines is not None:
            self.play(FadeOut(self.tlines), run_time=0.25)
        top = self.tbox[0].get_top()[1]
        left = self.tbox[0].get_left()[0] + 0.35
        prompt = mono("$", 22, MINT)
        c = mono(cmd, 22, INK, t2c={"git": FUNC})
        line = VGroup(prompt, c).arrange(RIGHT, buff=0.22).move_to([0, top - 0.38, 0]).align_to([left, 0, 0], LEFT)
        self.tlines = VGroup(line)
        self.add(prompt)
        self.play(AddTextLetterByLetter(c, time_per_char=0.035), run_time=max(0.4, 0.035 * len(cmd)))
        for k, (text, color) in enumerate(out):
            self.tlines.add(mono(text, 20, color).move_to([0, top - 0.85 - k * 0.38, 0]).align_to([left, 0, 0], LEFT))
        if out:
            self.play(FadeIn(VGroup(*self.tlines[1:])), run_time=0.3)
        self.wait(wait)

    # ---- the graph ----
    def commit(self, x, y, color=MINT):
        return Circle(radius=0.22, fill_color=color, fill_opacity=1, stroke_width=0).move_to([x, y, 0])

    def pill(self, word, at, side, current):
        t = mono(word, 20, BG if current else GOLD, weight=BOLD)
        p = RoundedRectangle(width=t.width + 0.4, height=0.42, corner_radius=0.21, fill_color=GOLD,
                             fill_opacity=1 if current else 0, stroke_color=GOLD, stroke_width=2)
        g = VGroup(p, t.move_to(p))
        return g.next_to(at, side, buff=0.18)

    def here(self, pill_):
        return sans("you are here", 16, GOLD).next_to(pill_, RIGHT, buff=0.15)

    def construct(self):
        self.title_card("GIT · BRANCHES AND MERGING", "Try ideas without breaking main",
                        "A branch is a safe copy. Merging brings the work back.")
        self.tbox = self.term()
        self.tlines = None
        self.play(FadeIn(self.cap_box), FadeIn(self.tbox), run_time=0.4)

        # ---- main ----
        xs = [-4.6, -3.1, -1.6]
        mains = VGroup(*[self.commit(x, MAIN_Y) for x in xs])
        links = VGroup(*[Line(a.get_right(), b.get_left(), color=MINT, stroke_width=4) for a, b in zip(mains, mains[1:])])
        main_l = self.pill("main", mains[-1], DOWN, True)
        here = self.here(main_l)
        self.play(LaggedStart(*[GrowFromCenter(c) for c in mains], lag_ratio=0.3), Create(links), run_time=1.0)
        self.play(FadeIn(main_l), FadeIn(here), run_time=0.4)
        self.caption("Each dot is a commit. main is the branch you start on: your working website.", 1.0)

        # ---- a new branch ----
        self.type_cmd("git switch -c sound", [("Switched to a new branch 'sound'", INK)])
        snd_l = self.pill("sound", mains[-1], UP, True)
        main_off = self.pill("main", mains[-1], DOWN, False)
        self.play(FadeIn(snd_l, shift=DOWN * 0.1), Transform(main_l, main_off), here.animate.next_to(snd_l, RIGHT, buff=0.15), run_time=0.6)
        self.caption("git switch -c makes a new branch called sound and moves you onto it.", 0.2)
        self.caption("A branch is just a name that points at a commit. Nothing is copied yet.", 0.6)

        # ---- commits on the branch ----
        br = VGroup()
        prev = mains[-1]
        for k, (x, msg) in enumerate(((-0.1, "Add a beep"), (1.4, "Make it louder"))):
            self.type_cmd(f'git commit -m "{msg}"', wait=0.1)
            c = self.commit(x, BR_Y, GOLD)
            ln = Line(prev.get_center(), c.get_center(), color=GOLD, stroke_width=4).set_z_index(-1)
            m = sans(msg, 16, MUTED).next_to(c, UP, buff=0.12)
            self.play(Create(ln), GrowFromCenter(c), snd_l.animate.next_to(c, UP, buff=0.18).shift(UP * 0.35), FadeIn(m),
                      here.animate.next_to(c, UP, buff=0.18).shift(UP * 0.35 + RIGHT * (snd_l.width / 2 + 0.85)), run_time=0.6)
            br.add(VGroup(c, ln, m))
            prev = c
        self.caption("New commits go on the sound branch. main hasn't moved: your website is safe.", 1.0)

        # ---- back to main ----
        self.type_cmd("git switch main", [("Switched to branch 'main'", INK)])
        main_on = self.pill("main", mains[-1], DOWN, True)
        snd_off = self.pill("sound", br[-1][0], UP, False).shift(UP * 0.35)
        self.play(Transform(main_l, main_on), Transform(snd_l, snd_off), here.animate.next_to(main_on, RIGHT, buff=0.15), run_time=0.6)
        self.caption("Switch back, and your files go back to how they are on main. The beep is gone, for now.", 0.6)

        self.type_cmd('git commit -m "Fix a typo"', wait=0.1)
        f = self.commit(1.4, MAIN_Y)
        fl = Line(mains[-1].get_right(), f.get_left(), color=MINT, stroke_width=4)
        self.play(Create(fl), GrowFromCenter(f), main_l.animate.next_to(f, DOWN, buff=0.18), run_time=0.6)
        self.play(here.animate.next_to(main_l, RIGHT, buff=0.15), run_time=0.3)
        self.caption("Meanwhile main gets a commit of its own. Now both branches have new work.", 0.6)

        # ---- merge ----
        self.type_cmd("git merge sound", [("Merge made by the 'ort' strategy.", INK)])
        mg = self.commit(3.5, MAIN_Y)
        l1 = Line(f.get_right(), mg.get_left(), color=MINT, stroke_width=4)
        l2 = Line(br[-1][0].get_center(), mg.get_center(), color=GOLD, stroke_width=4).set_z_index(-1)
        ring = Circle(radius=0.32, color=MINT, stroke_width=3).move_to(mg)
        self.play(Create(l1), Create(l2), GrowFromCenter(mg), run_time=0.8)
        self.play(main_l.animate.next_to(mg, DOWN, buff=0.18), Create(ring), run_time=0.5)
        self.play(here.animate.next_to(main_l, RIGHT, buff=0.15), run_time=0.3)
        self.caption("git merge joins the two lines with a merge commit. main now has the beep and the fix.", 1.6)

        # ---- conflicts ----
        graph = VGroup(mains, links, main_l, here, snd_l, br, f, fl, mg, l1, l2, ring)
        self.play(FadeOut(graph), run_time=0.5)
        self.caption("But if both branches changed the same line, Git can't choose. That's a conflict.", 0.2)
        fbox = card(6.6, 2.55, r=0.16).move_to([0, 1.55, 0])
        fname = mono("index.html", 18, MUTED).next_to(fbox, UP, buff=0.06).align_to(fbox, LEFT)
        rows = VGroup(*[mono(t, 22, c) for t, c in CONFLICT]).arrange(DOWN, buff=0.12, aligned_edge=LEFT).move_to(fbox)
        self.type_cmd("git merge sound", [("CONFLICT (content): Merge conflict in index.html", ACCENT)])
        self.play(FadeIn(fbox), FadeIn(fname), LaggedStart(*[FadeIn(r) for r in rows], lag_ratio=0.15), run_time=0.9)
        self.caption("Git shows both versions: yours on main at the top, the branch's below the line.", 1.0)
        self.play(rows[1].animate.set_color(GOLD), run_time=0.3)
        keep = mono("<h1>Robo Arena</h1>", 22, MINT).move_to(fbox)
        self.play(FadeOut(rows[0]), FadeOut(rows[2]), FadeOut(rows[3]), FadeOut(rows[4]), Transform(rows[1], keep), run_time=0.8)
        self.caption("Step 1: keep the line you want and delete the marker lines.", 0.4)
        self.type_cmd("git add index.html", wait=0.2)
        self.caption("Step 2: git add the fixed file.", 0.2)
        self.type_cmd('git commit -m "Merge sound"', [("[main 7c2e9b4] Merge sound", INK)])
        self.caption("Step 3: commit. The conflict is fixed and the merge is finished.", 1.2)

        self.recap([("git switch -c name", "make a branch and move onto it"),
                    ("git switch main", "go back to main"),
                    ("git merge name", "bring a branch's work into this one"),
                    ("conflict", "keep a line, delete markers, add, commit")],
                   "Your turn: make a branch, commit on it, then merge it into main.", code_size=24, split=0.0)
