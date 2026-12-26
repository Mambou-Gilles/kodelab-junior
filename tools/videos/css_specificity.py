from kj import *

CSS = [
    "p      { color: blue; }",
    ".note  { color: green; }",
    ".alert { color: orange; }",
    "#intro { color: red; }",
    "p      { color: purple; }",
]
# (selector, colour word, page colour, code colour, score)
RULES = [
    ("p", "blue", "#1a4fd6", "#7aa2ff", (0, 0, 1)),
    (".note", "green", "#1f8a4c", "#3ccf91", (0, 1, 0)),
    (".alert", "orange", "#e07b00", "#ffa94d", (0, 1, 0)),
    ("#intro", "red", "#d9332a", "#ef5246", (1, 0, 0)),
    ("p", "purple", "#7b3fbf", "#c792ea", (0, 0, 1)),
]
RX = 3.65
COL = [RX + 0.25, RX + 1.15, RX + 1.95]


class CssSpecificity(KJScene):
    def construct(self):
        self.title_card("CSS · SPECIFICITY", "When rules fight, which colour wins?",
                        "Five rules want to colour the same paragraph. Let's score them.")

        # ---- HTML card ----
        html_card = card(7.3, 0.9, r=0.2).move_to([-3.35, 2.85, 0])
        html_label = sans("HTML", 20, MUTED).next_to(html_card, UP, buff=0.1).align_to(html_card, LEFT).shift(RIGHT * 0.15)
        html_src = '<p id="intro" class="note alert">Hello!</p>'
        html = mono(html_src, 20, INK)
        for sub, col in [("<p", MUTED), ("id=", GOLD), ('"intro"', STR), ("class=", GOLD), ('"note alert"', STR), ("</p>", MUTED)]:
            part(html, html_src, sub).set_color(col)
        part(html, html_src, ">", 0).set_color(MUTED)
        html.scale_to_fit_width(min(html.width, html_card.width - 0.6))
        html.move_to(html_card).align_to(html_card, LEFT).shift(RIGHT * 0.3)

        # ---- CSS panel ----
        self.code_panel(CSS, {}, center=-3.35, width=7.3, top_y=1.85, size=22, step=0.5, label="CSS")
        for k, (sel, word, _, code_col, _) in enumerate(RULES):
            src = CSS[k]
            part(self.lines[k], src, sel).set_color(SEL)
            part(self.lines[k], src, "color:").set_color(PROP)
            part(self.lines[k], src, word).set_color(code_col)

        # ---- page preview ----
        page = card(5.0, 1.5, fill="#ffffff", stroke=LINE, r=0.2).move_to([RX, 2.4, 0])
        page_label = sans("Page", 20, MUTED).next_to(page, UP, buff=0.1).align_to(page, LEFT).shift(RIGHT * 0.15)
        hello = sans("Hello!", 52, "#222222", BOLD).move_to(page)

        # ---- scoreboard ----
        board = card(5.0, 2.95, r=0.2).move_to([RX, -1.0, 0])
        board_label = sans("Scoreboard", 20, MUTED).next_to(board, UP, buff=0.1).align_to(board, LEFT).shift(RIGHT * 0.15)
        head_y = board.get_top()[1] - 0.32
        heads = VGroup(sans("selector", 18, MUTED).move_to([0, head_y, 0]).align_to([RX - 2.15, 0, 0], LEFT),
                       *[sans(h, 18, MUTED).move_to([x, head_y, 0]) for h, x in zip(["ids", "classes", "tags"], COL)])

        self.play(FadeIn(html_card), FadeIn(html_label), FadeIn(html), FadeIn(page), FadeIn(page_label), FadeIn(hello),
                  FadeIn(board), FadeIn(board_label), FadeIn(heads), FadeIn(self.cap_box), run_time=0.7)
        self.caption("One paragraph with an id (intro) and two classes (note and alert).", 2.2)
        self.show_code()
        self.caption("Every one of these rules matches that paragraph. Who wins?", 1.8)

        rows, best = [], None
        win_box = None

        def add_row(k):
            sel, _, _, _, score = RULES[k]
            y = head_y - 0.45 - k * 0.42
            r = VGroup(mono(sel, 22, SEL).move_to([0, y, 0]).align_to([RX - 2.15, 0, 0], LEFT),
                       *[mono(str(v), 24, INK if v else MUTED).move_to([x, y, 0]) for v, x in zip(score, COL)])
            rows.append(r)
            return r

        def win_target(k):
            return RoundedRectangle(width=4.7, height=0.4, corner_radius=0.08, fill_color=GOLD, fill_opacity=0.14,
                                    stroke_color=GOLD, stroke_width=2).move_to([RX, rows[k].get_y(), 0])

        def recolour(k):
            _, _, page_col, _, _ = RULES[k]
            return hello.animate.set_color(page_col)

        # 1. p
        self.focus([0], "p")
        r = add_row(0)
        self.play(FadeIn(r, shift=RIGHT * 0.2), run_time=0.5)
        win_box = win_target(0)
        self.play(FadeIn(win_box), recolour(0), run_time=0.6)
        self.caption("p is a tag selector. Its score: 0 ids, 0 classes, 1 tag.", 2.2)

        # 2. .note
        self.focus([1], ".note")
        r = add_row(1)
        self.play(FadeIn(r, shift=RIGHT * 0.2), run_time=0.5)
        self.caption("Compare from the left, like medals. One class beats any number of tags.", 0.6)
        self.play(Indicate(rows[1][2], color=GOLD, scale_factor=1.4), run_time=0.7)
        self.play(Transform(win_box, win_target(1)), recolour(1), run_time=0.6)
        self.wait(1.4)

        # 3. .alert (tie)
        self.focus([2], ".alert")
        r = add_row(2)
        self.play(FadeIn(r, shift=RIGHT * 0.2), run_time=0.5)
        self.caption("A tie with .note! When scores are equal, the rule that comes later wins.", 0.6)
        self.play(Transform(win_box, win_target(2)), recolour(2), run_time=0.6)
        self.wait(1.8)

        # 4. #intro
        self.focus([3], "#intro")
        r = add_row(3)
        self.play(FadeIn(r, shift=RIGHT * 0.2), run_time=0.5)
        self.caption("An id is the gold medal. It beats any number of classes.", 0.6)
        self.play(Indicate(rows[3][1], color=GOLD, scale_factor=1.4), run_time=0.7)
        self.play(Transform(win_box, win_target(3)), recolour(3), run_time=0.6)
        self.wait(1.4)

        # 5. p again (comes last, still loses)
        self.focus([4], "p")
        r = add_row(4)
        self.play(FadeIn(r, shift=RIGHT * 0.2), run_time=0.5)
        self.caption("This rule comes last, but it only has 1 tag.", 0.4)
        self.play(hello.animate.set_color(RULES[4][2]), run_time=0.35)
        self.play(hello.animate.set_color(RULES[3][2]), Wiggle(hello, scale_value=1.05), run_time=0.6)
        strike = Line(rows[4].get_left() + LEFT * 0.1, rows[4].get_right() + RIGHT * 0.1, color=ACCENT, stroke_width=3)
        self.play(Create(strike), run_time=0.4)
        self.caption("Coming later only wins a tie. #intro still wins, so the text stays red.", 2.6)
        self.focus(None)

        self.recap([("(ids, classes, tags)", "compare from the left, like medals"),
                    ("#intro", "one id beats any number of classes"),
                    (".note", "one class beats any number of tags"),
                    ("a tie", "the rule that comes later wins")],
                   "Your turn: add p.note { color: pink; }. Which colour wins?", split=-0.6)
