from kj import *

HTML = [
    "<body>",
    "  <h1>Robo Arena</h1>",
    '  <p id="score">Score: 0</p>',
    "  <button>Attack!</button>",
    "</body>",
]
JS = [
    'const btn = document.querySelector("button");',
    'const out = document.querySelector("#score");',
    "let points = 0;",
    "",
    'btn.addEventListener("click", () => {',
    "  points = points + 10;",
    '  out.textContent = "Score: " + points;',
    "});",
]
TX = 4.0


class DomEvents(KJScene):
    def node(self, tag, text=None, color=FUNC):
        t = mono(tag, 20, color)
        box_h = 0.62 if text is None else 0.95
        box = card(1.62, box_h, r=0.14)
        if text is None:
            t.move_to(box)
            return VGroup(box, t)
        sub = mono(text, 15, INK)
        VGroup(t, sub).arrange(DOWN, buff=0.1).move_to(box)
        return VGroup(box, t, sub)

    def construct(self):
        self.title_card("JAVASCRIPT · THE DOM", "Your page is a tree of boxes",
                        "JavaScript can find a box, change it, and listen for clicks.")

        html_colors = {"<body>": FUNC, "</body>": FUNC, "<h1>": FUNC, "</h1>": FUNC, "<p": FUNC, "</p>": FUNC,
                       "<button>": FUNC, "</button>": FUNC, 'id=': PROP, '"score"': STR}
        self.code_panel(HTML, html_colors, center=-3.3, width=7.0, top_y=2.6, size=22, step=0.55, label="HTML")
        self.show_code(extra=[self.cap_box])

        # ---- the tree ----
        doc = self.node("document", color=KEY).move_to([TX, 2.7, 0])
        body = self.node("body").move_to([TX, 1.5, 0])
        h1 = self.node("h1", "Robo Arena").move_to([TX - 1.85, 0.05, 0])
        p = self.node("p#score", "Score: 0").move_to([TX, 0.05, 0])
        btn = self.node("button", "Attack!").move_to([TX + 1.85, 0.05, 0])

        def link(a, b):
            return Line(a.get_bottom(), b.get_top(), color=LINE, stroke_width=3)

        self.caption("The browser reads your HTML and builds a tree of objects. It's called the DOM.", 0.3)
        self.play(FadeIn(doc, shift=DOWN * 0.1), run_time=0.5)
        self.focus([0, 4])
        self.play(Create(link(doc, body)), FadeIn(body, shift=DOWN * 0.1), run_time=0.6)
        links = VGroup()
        for row, n in ((1, h1), (2, p), (3, btn)):
            self.focus([row])
            l = link(body, n)
            links.add(l)
            self.play(Create(l), FadeIn(n, shift=DOWN * 0.1), run_time=0.55)
        self.focus(None)
        self.caption("Every tag becomes a box in the tree. The body box holds the other three.", 1.6)

        # ---- switch to JavaScript ----
        old = VGroup(self.code_card, self.code_label, self.lines)
        self.play(FadeOut(old), FadeOut(self.hl), run_time=0.5)
        js_colors = {"const": KEY, "let": KEY, "document": KEY, "querySelector": FUNC, "addEventListener": FUNC,
                     "textContent": PROP, '"button"': STR, '"#score"': STR, '"click"': STR, '"Score: "': STR,
                     "10": NUM, "=>": KEY}
        self.code_panel(JS, js_colors, center=-3.25, width=7.6, top_y=3.0, size=18, step=0.47, label="JavaScript")
        self.show_code()

        def tag_on(n, word):
            t = mono(word, 18, BG, weight=BOLD)
            pill = RoundedRectangle(width=t.width + 0.3, height=0.36, corner_radius=0.18, fill_color=GOLD, fill_opacity=1, stroke_width=0)
            g = VGroup(pill, t.move_to(pill)).next_to(n, DOWN, buff=0.15)
            return g

        # querySelector: a search that walks down the tree
        self.focus([0], 'querySelector("button")')
        self.caption('document.querySelector("button") searches the tree for the first button.', 0.2)
        dot = Dot(doc.get_center(), radius=0.12, color=GOLD)
        self.play(FadeIn(dot), run_time=0.2)
        for n in (body, h1, p, btn):
            self.play(dot.animate.move_to(n.get_center()), run_time=0.4)
        self.play(n[0].animate.set_stroke(GOLD, 4), FadeOut(dot), run_time=0.3)
        b_tag = tag_on(btn, "btn")
        self.play(FadeIn(b_tag, shift=UP * 0.1), run_time=0.4)
        self.caption("Now the name btn points to that box in the page.", 1.0)

        self.focus([1], '"#score"')
        p_tag = tag_on(p, "out")
        self.play(p[0].animate.set_stroke(GOLD, 4), FadeIn(p_tag, shift=UP * 0.1), run_time=0.5)
        self.caption("A hash means an id, so #score finds the paragraph with id score.", 1.0)
        self.focus([2], "0")
        pts = VGroup(sans("points", 22, MUTED), mono("0", 30, NUM)).arrange(RIGHT, buff=0.25).move_to([TX - 1.85, -0.95, 0])
        self.play(FadeIn(pts), run_time=0.4)

        # addEventListener: it waits
        self.focus([4, 7])
        ear = VGroup(Circle(radius=0.17, color=MINT, stroke_width=3), sans("waiting for a click", 18, MINT)).arrange(RIGHT, buff=0.15)
        ear.next_to(b_tag, DOWN, buff=0.25).align_to(btn, RIGHT)
        self.play(FadeIn(ear), run_time=0.4)
        self.play(ear[0].animate.scale(1.35).set_stroke(opacity=0.3), rate_func=there_and_back, run_time=0.8)
        self.caption("addEventListener doesn't run the arrow function now. It waits for a click.", 1.6)

        # a click!
        def click(new_points, first):
            cursor = Polygon([0, 0, 0], [0.0, -0.5, 0], [0.14, -0.38, 0], [0.32, -0.42, 0], color=INK, fill_color=INK, fill_opacity=1, stroke_width=1)
            cursor.move_to(btn.get_center() + DR * 0.25 + RIGHT * 0.6 + DOWN * 0.4)
            self.play(FadeIn(cursor), run_time=0.25)
            self.play(cursor.animate.shift(UL * 0.45 + LEFT * 0.25), run_time=0.35)
            ring = Circle(radius=0.1, color=GOLD, stroke_width=4).move_to(cursor.get_corner(UL))
            self.play(ring.animate.scale(4).set_stroke(opacity=0), btn[0].animate.set_fill(LINE), run_time=0.4)
            self.play(btn[0].animate.set_fill(CARD), FadeOut(cursor), run_time=0.2)
            self.remove(ring)
            self.focus([5], "points + 10")
            if first:
                self.caption("Click! Now the function runs. points goes up by 10...", 0.2)
            self.play(Transform(pts[1], mono(str(new_points), 30, NUM).move_to(pts[1])), run_time=0.4)
            self.focus([6], "textContent")
            if first:
                self.caption("...and textContent changes the words inside the paragraph box.", 0.2)
            self.play(Transform(p[2], mono(f"Score: {new_points}", 15, GOLD).move_to(p[2])), run_time=0.5)
            self.wait(0.6 if first else 0.3)

        click(10, True)
        self.caption("Click again, and it runs again. Every click adds 10.", 0.2)
        click(20, False)
        click(30, False)

        # common mistake
        self.focus(None)
        self.caption('Careful: addEventListener("click", attack) hands over the function.', 1.0)
        self.caption("But attack() runs it straight away, before anyone clicks!", 1.8)

        self.recap([("document", "the page as a tree of boxes"),
                    ('querySelector("#id")', "finds one box"),
                    ("textContent", "the words inside a box"),
                    ('addEventListener("click", fn)', "runs fn on every click")],
                   "Your turn: make a Heal button that takes points down by 5.", code_size=22, split=0.6)
