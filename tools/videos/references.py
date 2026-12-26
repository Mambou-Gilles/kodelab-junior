from kj import *

NUMS = ["let x = 5;", "let y = x;", "y = 9;"]
OBJ = [
    "const a = { hp: 100 };",
    "const sameOne = a;",
    "const copy = { ...a };",
    "",
    "sameOne.hp = 50;",
    "console.log(a.hp);",
    "console.log(copy.hp);",
]
COLORS = {"let": KEY, "const": KEY, "hp": PROP, "console": KEY, "log": FUNC, "...": KEY}
NX, BX = 0.9, 4.7          # name tags and boxes, x


class References(KJScene):
    def pill(self, word, color=GOLD):
        t = mono(word, 22, BG, weight=BOLD)
        p = RoundedRectangle(width=max(1.3, t.width + 0.4), height=0.5, corner_radius=0.25, fill_color=color, fill_opacity=1, stroke_width=0)
        return VGroup(p, t.move_to(p))

    def value_box(self, name, value, y):
        tag = self.pill(name).move_to([NX, y, 0])
        box = card(1.3, 0.8, r=0.12).move_to([BX - 1.2, y, 0])
        v = mono(str(value), 30, NUM).move_to(box)
        return tag, box, v

    def obj_box(self, hp, y, label="an object"):
        box = card(2.9, 1.25, r=0.16).move_to([BX, y, 0])
        head = sans(label, 18, MUTED).move_to(box.get_top() + DOWN * 0.27)
        val = VGroup(mono("hp:", 26, PROP), mono(str(hp), 26, NUM)).arrange(RIGHT, buff=0.2).move_to(box).shift(DOWN * 0.15)
        return VGroup(box, head, val)

    def arrow(self, tag, box):
        return Arrow(tag.get_right(), box.get_left() + RIGHT * 0.02, buff=0.1, color=INK, stroke_width=4,
                     max_tip_length_to_length_ratio=0.12, tip_length=0.22)

    def construct(self):
        self.title_card("JAVASCRIPT · COPY OR SHARE?", "Why did my other variable change?",
                        "Numbers are copied. Objects and arrays are shared.")

        # ---- numbers are copied ----
        self.code_panel(NUMS, COLORS, center=-3.6, width=5.6, top_y=2.4, size=26, step=0.62, label="Numbers")
        self.show_code(extra=[self.cap_box])
        self.focus([0], "5")
        xt, xb, xv = self.value_box("x", 5, 1.6)
        self.play(FadeIn(xt), FadeIn(xb), FadeIn(xv), run_time=0.5)
        self.caption("A number lives right inside its variable.", 0.6)
        self.focus([1], "x")
        yt, yb, yv = self.value_box("y", 5, 0.2)
        fly = xv.copy()
        self.play(FadeIn(yt), FadeIn(yb), run_time=0.4)
        self.play(fly.animate.move_to(yb), run_time=0.7)
        self.remove(fly)
        self.add(yv)
        self.caption("let y = x copies the value. Now y has its own 5.", 0.6)
        self.focus([2], "9")
        self.play(Transform(yv, mono("9", 30, NUM).move_to(yb)), run_time=0.5)
        self.play(Indicate(xv, color=MINT), run_time=0.7)
        self.caption("Change y, and x stays 5. That's what most people expect.", 1.0)

        # ---- objects are shared ----
        self.play(FadeOut(VGroup(self.code_card, self.code_label, self.lines, xt, xb, xv, yt, yb, yv)), FadeOut(self.hl), run_time=0.5)
        self.code_panel(OBJ, COLORS, center=-3.75, width=6.0, top_y=3.0, size=22, step=0.52, label="Objects")
        self.show_code()

        self.focus([0], "{ hp: 100 }")
        at = self.pill("a").move_to([NX, 2.5, 0])
        box = self.obj_box(100, 1.85)
        a_ar = self.arrow(at, box)
        self.play(FadeIn(box, shift=LEFT * 0.1), run_time=0.5)
        self.play(FadeIn(at), GrowArrow(a_ar), run_time=0.5)
        self.caption("An object is too big to fit in a variable. a only holds an arrow to it.", 1.2)

        self.focus([1], "a", nth=1)
        st = self.pill("sameOne").move_to([NX, 1.2, 0])
        s_ar = self.arrow(st, box)
        self.play(FadeIn(st), run_time=0.4)
        self.play(GrowArrow(s_ar), run_time=0.6)
        self.caption("const sameOne = a copies the arrow, not the object. Two names, one box!", 1.2)

        self.focus([2], "{ ...a }")
        ct = self.pill("copy", MINT).move_to([NX, -0.15, 0])
        box2 = self.obj_box(100, -0.15, "a new object")
        box2[0].set_stroke(MINT, 2)
        c_ar = self.arrow(ct, box2)
        ghost = box[2].copy()
        self.play(FadeIn(box2[0]), FadeIn(box2[1]), run_time=0.4)
        self.play(ghost.animate.move_to(box2[2]), run_time=0.7)
        self.remove(ghost)
        self.add(box2[2])
        self.play(FadeIn(ct), GrowArrow(c_ar), run_time=0.5)
        self.caption("Spread { ...a } builds a brand-new box and copies every property into it.", 1.2)

        # change through sameOne
        self.focus([4], "sameOne.hp")
        dot = Dot(st.get_right(), radius=0.1, color=GOLD)
        self.play(FadeIn(dot), run_time=0.2)
        self.play(MoveAlongPath(dot, Line(s_ar.get_start(), s_ar.get_end())), run_time=0.6)
        self.play(FadeOut(dot), Transform(box[2][1], mono("50", 26, GOLD).move_to(box[2][1])), run_time=0.5)
        self.caption("sameOne.hp = 50 follows the arrow and changes the box.", 0.8)

        # console
        con = card(3.4, 1.15, r=0.14).move_to([BX - 0.25, -1.95, 0])
        con_l = sans("Console", 16, MUTED).next_to(con, UP, buff=0.08).align_to(con, LEFT)
        self.play(FadeIn(con), FadeIn(con_l), run_time=0.4)
        self.focus([5], "a.hp")
        self.play(a_ar.animate.set_color(GOLD), run_time=0.3)
        o1 = mono("50", 24, INK).move_to(con.get_top() + DOWN * 0.38 + LEFT * 1.2)
        n1 = sans("a changed too!", 20, ACCENT).next_to(o1, RIGHT, buff=0.35)
        self.play(FadeIn(o1), FadeIn(n1), run_time=0.4)
        self.caption("So a.hp is 50 as well. a and sameOne share the same box.", 1.4)
        self.focus([6], "copy.hp")
        self.play(a_ar.animate.set_color(INK), c_ar.animate.set_color(MINT), run_time=0.3)
        o2 = mono("100", 24, INK).next_to(o1, DOWN, buff=0.2).align_to(o1, LEFT)
        n2 = sans("the copy is safe", 20, MINT).next_to(o2, RIGHT, buff=0.22).align_to(n1, LEFT)
        self.play(FadeIn(o2), FadeIn(n2), run_time=0.4)
        self.caption("But copy.hp is still 100. The copy has its own box.", 1.4)
        self.focus(None)
        self.caption("Arrays work the same way: use [ ...list ] to copy an array.", 1.6)

        self.recap([("let y = x", "numbers: y gets its own copy"),
                    ("const b = a", "objects: two names, one box"),
                    ("{ ...a }", "makes a real copy of an object"),
                    ("[ ...list ]", "makes a real copy of an array")],
                   "Your turn: copy a player before a risky move, then change only the copy.", code_size=26, split=-0.6)
