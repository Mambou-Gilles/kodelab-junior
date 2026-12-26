from kj import *

CODE = [
    ".gallery {",
    "  display: grid;",
    "  grid-template-columns: 1fr 1fr 1fr;",
    "  gap: 16px;",
    "}",
    ".big {",
    "  grid-column: span 2;",
    "}",
]
COLORS = {".gallery": SEL, ".big": SEL, "display": PROP, "grid-template-columns": PROP, "gap": PROP,
          "grid-column": PROP, "span": STR, "16px": NUM, "1fr": NUM, "2fr": NUM}
GX, GW, GTOP = 3.75, 6.0, 2.55        # the grid container
ROW_H = 0.78
TINTS = [FUNC, GOLD, MINT, KEY, NUM, SEL]


class CssGrid(KJScene):
    def layout(self, fracs, gap, spans=None):
        """Rectangles (x, y, w) for 6 items in a grid with these column shares."""
        spans = spans or {}
        free = GW - 0.3 - gap * (len(fracs) - 1)
        widths = [free * f / sum(fracs) for f in fracs]
        lefts, x = [], GX - GW / 2 + 0.15
        for w in widths:
            lefts.append(x)
            x += w + gap
        out, col, row = [], 0, 0
        for k in range(6):
            s = spans.get(k, 1)
            if col + s > len(fracs):
                col, row = 0, row + 1
            w = sum(widths[col:col + s]) + gap * (s - 1)
            y = GTOP - 0.2 - ROW_H / 2 - row * (ROW_H + gap)
            out.append((lefts[col] + w / 2, y, w))
            col += s
        return out, lefts, widths

    def item(self, k, x, y, w, h=ROW_H - 0.06):
        b = RoundedRectangle(width=w, height=h, corner_radius=0.1, fill_color=TINTS[k], fill_opacity=0.22,
                             stroke_color=TINTS[k], stroke_width=2).move_to([x, y, 0])
        return VGroup(b, mono(str(k + 1), 22, TINTS[k]).move_to(b))

    def guides(self, lefts, widths, rows=2, gap=0.0):
        bottom = GTOP - 0.2 - rows * ROW_H - (rows - 1) * gap
        xs = lefts + [lefts[-1] + widths[-1]]
        g = VGroup()
        for n, x in enumerate(xs):
            g.add(DashedLine([x, GTOP + 0.05, 0], [x, bottom - 0.15, 0], color=MUTED, stroke_width=2, dash_length=0.08))
            g.add(mono(str(n + 1), 16, MUTED).move_to([x, GTOP + 0.25, 0]))
        return g

    def construct(self):
        self.title_card("CSS · GRID", "Grid lays boxes out in rows and columns",
                        "You choose the columns. Grid fills them in for you.")

        self.code_panel(CODE, COLORS, center=-3.55, width=6.9, top_y=3.0, size=20, step=0.48, label="CSS")
        box = card(GW, 4.85, r=0.18).move_to([GX, GTOP + 0.35 - 4.85 / 2, 0])
        lab = sans(".gallery", 16, MUTED).next_to(box, UP, buff=0.06).align_to(box, LEFT)
        self.play(FadeIn(self.code_card), FadeIn(self.code_label), FadeIn(box), FadeIn(lab), FadeIn(self.cap_box), run_time=0.6)
        self.add(self.hl)
        for k in (1, 2, 3, 5, 6, 7):
            self.lines[k].set_opacity(0)
        self.play(FadeIn(self.lines[0]), FadeIn(self.lines[4]), run_time=0.4)

        # six boxes, one under the other
        items = VGroup()
        for k in range(6):
            items.add(self.item(k, GX, GTOP - 0.18 - 0.3 - k * 0.66, GW - 0.3, 0.56))
        self.play(LaggedStart(*[FadeIn(i, shift=DOWN * 0.1) for i in items], lag_ratio=0.12), run_time=1.0)
        self.caption("Here are six boxes in a gallery. Normally they stack one under the other.", 0.6)

        # display: grid
        self.play(self.lines[1].animate.set_opacity(1), run_time=0.3)
        self.focus([1], "grid")
        self.caption("display: grid turns the gallery into a grid. With no columns yet, it's just one column.", 0.8)

        # three equal columns
        self.play(self.lines[2].animate.set_opacity(1), run_time=0.3)
        self.focus([2], "1fr 1fr 1fr")
        rects, lefts, widths = self.layout([1, 1, 1], 0.0)
        self.play(*[Transform(it, self.item(k, *r)) for k, (it, r) in enumerate(zip(items, rects))], run_time=1.0)
        lines = self.guides(lefts, widths)
        self.play(FadeIn(lines), run_time=0.4)
        self.caption("grid-template-columns makes three columns. Boxes fill them left to right, then wrap.", 0.4)
        self.caption("The dashed lines are the grid lines. Grid numbers them from 1.", 0.8)

        # fr shares
        self.swap_line(2, "  grid-template-columns: 1fr 2fr 1fr;", COLORS)
        self.focus([2], "1fr 2fr 1fr")
        rects, lefts, widths = self.layout([1, 2, 1], 0.0)
        self.play(*[Transform(it, self.item(k, *r)) for k, (it, r) in enumerate(zip(items, rects))],
                  Transform(lines, self.guides(lefts, widths)), run_time=1.0)
        shares = VGroup(*[mono(t, 20, GOLD).move_to([l + w / 2, GTOP - 0.2 - 2 * ROW_H - 0.55, 0]) for t, l, w in zip(("1 share", "2 shares", "1 share"), lefts, widths)])
        self.play(FadeIn(shares), run_time=0.4)
        self.caption("fr means one share of the space. 1fr 2fr 1fr is 4 shares: the middle gets 2 of them.", 1.4)
        self.play(FadeOut(shares), run_time=0.3)

        # gap
        self.play(self.lines[3].animate.set_opacity(1), run_time=0.3)
        self.focus([3], "16px")
        gap = 16 * 0.018
        rects, lefts, widths = self.layout([1, 2, 1], gap)
        self.play(*[Transform(it, self.item(k, *r)) for k, (it, r) in enumerate(zip(items, rects))], FadeOut(lines), run_time=0.9)
        self.caption("gap adds space between the boxes, but not around the outside. No margins needed!", 1.0)

        # span
        self.play(self.lines[5].animate.set_opacity(1), self.lines[6].animate.set_opacity(1), self.lines[7].animate.set_opacity(1), run_time=0.4)
        self.focus([6], "span 2")
        rects, lefts, widths = self.layout([1, 2, 1], gap, {0: 2})
        self.play(*[Transform(it, self.item(k, *r)) for k, (it, r) in enumerate(zip(items, rects))], run_time=1.0)
        lines = self.guides(lefts, widths, rows=3, gap=gap)
        self.play(FadeIn(lines), run_time=0.4)
        self.caption("span 2 stretches box 1 across two columns, from line 1 to line 3.", 0.4)
        self.caption("The other boxes simply move along and wrap onto the next row.", 1.2)
        self.focus(None)
        self.caption("Flexbox lines things up in one row. Grid places them in rows and columns.", 1.4)

        self.recap([("display: grid", "turns on grid"),
                    ("grid-template-columns", "how many columns, how wide"),
                    ("1fr 2fr", "shares of the free space"),
                    ("gap", "space between boxes"),
                    ("grid-column: span 2", "a box that is two columns wide")],
                   "Your turn: make a 4-column gallery where the first photo spans 2.", code_size=24, split=0.2)
