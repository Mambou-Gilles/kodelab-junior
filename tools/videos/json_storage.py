from kj import *

A = [
    'localStorage.setItem("score", 10);',
    'const saved = localStorage.getItem("score");',
    "console.log(saved + 5);",
]
B = [
    'const player = { name: "Zap", hp: 100 };',
    'localStorage.setItem("player", player);',
]
C = [
    'const player = { name: "Zap", hp: 100 };',
    "const text = JSON.stringify(player);",
    'localStorage.setItem("player", text);',
    "",
    'const loaded = localStorage.getItem("player");',
    "const back = JSON.parse(loaded);",
    "console.log(back.hp + 1);",
]
COLORS = {"localStorage": KEY, "setItem": FUNC, "getItem": FUNC, "const": KEY, "console": KEY, "log": FUNC,
          "JSON": KEY, "stringify": FUNC, "parse": FUNC, '"score"': STR, '"player"': STR, '"Zap"': STR,
          "name": PROP, "hp": PROP}
RX = 3.9
FLAT = '{"name":"Zap","hp":100}'


class JsonStorage(KJScene):
    def store(self):
        box = card(5.8, 2.05, r=0.18).move_to([RX, 1.85, 0])
        head = VGroup(mono("localStorage", 20, KEY), sans("only keeps text", 18, MUTED)).arrange(RIGHT, buff=0.3)
        head.move_to(box.get_top() + DOWN * 0.3).align_to(box, LEFT).shift(RIGHT * 0.3)
        return VGroup(box, head)

    def row(self, key, value, k, color=STR):
        y = self.shelf[0].get_top()[1] - 0.85 - k * 0.6
        kt = mono(f'"{key}"', 18, MUTED).move_to([0, y, 0]).align_to(self.shelf[0], LEFT).shift(RIGHT * 0.35)
        ar = mono("→", 18, MUTED).next_to(kt, RIGHT, buff=0.2)
        vt = mono(value, 18, color).next_to(ar, RIGHT, buff=0.2)
        return kt, ar, vt

    def console_box(self):
        box = card(5.8, 0.85, r=0.14).move_to([RX, -2.15, 0])
        lab = sans("Console", 16, MUTED).next_to(box, UP, buff=0.08).align_to(box, LEFT)
        return VGroup(box, lab)

    def obj(self, y):
        box = card(3.4, 1.2, r=0.16).move_to([RX, y, 0])
        r1 = VGroup(mono("name:", 20, PROP), mono('"Zap"', 20, STR)).arrange(RIGHT, buff=0.15)
        r2 = VGroup(mono("hp:", 20, PROP), mono("100", 20, NUM)).arrange(RIGHT, buff=0.15)
        rows = VGroup(r1, r2).arrange(DOWN, buff=0.15, aligned_edge=LEFT).move_to(box)
        head = sans("an object", 16, MUTED).next_to(box, UP, buff=0.06).align_to(box, LEFT)
        return VGroup(box, rows, head)

    def swap_panel(self, code, size=18, width=7.6):
        gone = [FadeOut(VGroup(self.code_card, self.code_label, self.lines)), FadeOut(self.hl)]
        if self.mark is not None:
            gone.append(FadeOut(self.mark))
            self.mark = None
        self.play(*gone, run_time=0.4)
        self.code_panel(code, COLORS, center=-3.25, width=width, top_y=3.0, size=size, step=0.47, label="JavaScript")
        self.show_code()

    def construct(self):
        self.title_card("JAVASCRIPT · SAVING DATA", "localStorage only keeps text",
                        "So we turn objects into text with JSON, and back again.")

        self.code_panel(A, COLORS, center=-3.25, width=7.6, top_y=3.0, size=18, step=0.5, label="JavaScript")
        self.shelf = self.store()
        self.show_code(extra=[self.cap_box, self.shelf])
        con = self.console_box()

        # ---- numbers come back as text ----
        self.focus([0], "10")
        kt, ar, vt = self.row("score", "10", 0, NUM)
        self.play(FadeIn(kt), FadeIn(ar), FadeIn(vt), run_time=0.5)
        self.caption("setItem saves a value under a name, so it's still there after a refresh.", 0.4)
        q = mono('"10"', 18, STR).move_to(vt).align_to(vt, LEFT)
        self.play(Transform(vt, q), run_time=0.6)
        self.caption('But watch: the number 10 is saved as the text "10".', 0.6)
        self.focus([1], 'getItem("score")')
        got = vt.copy()
        self.play(FadeIn(con), got.animate.move_to([RX - 1.2, 0.0, 0]), run_time=0.7)
        sv = mono("saved", 18, GOLD).next_to(got, LEFT, buff=0.3)
        self.play(FadeIn(sv), run_time=0.3)
        self.caption("getItem gives it back... still as text.", 0.4)
        self.focus([2], "saved + 5")
        out = mono("105", 22, INK).move_to(con[0]).align_to(con[0], LEFT).shift(RIGHT * 0.35)
        oops = sans("not 15!", 20, ACCENT).next_to(out, RIGHT, buff=0.35)
        self.play(FadeIn(out), FadeIn(oops), run_time=0.5)
        self.caption('So saved + 5 sticks the texts together: "105", not 15!', 1.0)
        self.caption("Fix: Number(saved) turns the text back into a number.", 1.2)
        self.play(FadeOut(VGroup(got, sv, out, oops, kt, ar, vt, con)), run_time=0.4)

        # ---- objects are worse ----
        self.swap_panel(B)
        self.focus([0])
        o = self.obj(0.0)
        self.play(FadeIn(o), run_time=0.5)
        self.focus([1], "player", nth=1)
        kt, ar, vt = self.row("player", "[object Object]", 0, ACCENT)
        flyer = o[1].copy()
        self.play(flyer.animate.scale(0.4).move_to(vt), run_time=0.7)
        self.play(FadeOut(flyer), FadeIn(kt), FadeIn(ar), FadeIn(vt), run_time=0.4)
        self.caption("Save an object straight away, and you only get the useless text [object Object].", 1.2)
        self.caption("Your name and hp are gone. We need to pack the object into text first.", 1.0)
        self.play(FadeOut(VGroup(kt, ar, vt, o)), run_time=0.4)

        # ---- JSON ----
        self.swap_panel(C)
        self.focus([0])
        o = self.obj(0.0)
        self.play(FadeIn(o), run_time=0.5)
        self.focus([1], "JSON.stringify")
        flat = mono(FLAT, 20, STR).move_to([RX, -1.0, 0])
        self.play(TransformFromCopy(o[1], flat), run_time=1.0)
        self.caption("JSON.stringify packs the object flat, into text that keeps every property.", 1.0)
        self.focus([2], "text")
        kt, ar, vt = self.row("player", FLAT, 0, STR)
        self.play(flat.animate.move_to(vt).scale(18 / 20), FadeIn(kt), FadeIn(ar), run_time=0.8)
        self.remove(flat)
        self.add(vt)
        self.play(FadeOut(o), run_time=0.3)
        self.caption("Text is fine for localStorage. It's saved, even after you close the page.", 1.0)

        self.focus([4], 'getItem("player")')
        back_txt = vt.copy()
        self.play(back_txt.animate.move_to([RX, -1.0, 0]), run_time=0.7)
        self.caption("Loading gives us the text back...", 0.2)
        self.focus([5], "JSON.parse")
        o2 = self.obj(0.0)
        o2[2].become(sans("a real object again", 16, MINT).next_to(o2[0], UP, buff=0.06).align_to(o2[0], LEFT))
        o2[0].set_stroke(MINT, 2)
        self.play(FadeIn(o2[0]), FadeIn(o2[2]), run_time=0.3)
        self.play(FadeOut(back_txt, target_position=o2[0].get_center(), scale=0.5), FadeIn(o2[1], scale=0.6), run_time=0.9)
        self.caption("...and JSON.parse unpacks it into a real object again.", 0.6)
        self.focus([6], "back.hp + 1")
        self.play(FadeIn(con), run_time=0.3)
        out = mono("101", 22, INK).move_to(con[0]).align_to(con[0], LEFT).shift(RIGHT * 0.35)
        good = sans("hp is a number again", 20, MINT).next_to(out, RIGHT, buff=0.35)
        self.play(FadeIn(out), FadeIn(good), run_time=0.5)
        self.caption("This time 100 + 1 really is 101, because hp came back as a number.", 1.4)
        self.focus(None)
        self.caption("Lists work the same: stringify before you save, parse after you load.", 1.6)

        self.recap([("setItem / getItem", "save and load text by name"),
                    ("Number(text)", "turns saved text back into a number"),
                    ("JSON.stringify(obj)", "object or list into text"),
                    ("JSON.parse(text)", "text back into an object or list")],
                   "Your turn: save a list of high scores, then load it back.", code_size=24, split=0.0)
