from kj import *

CODE = [
    ".row {",
    "  display: block;",
    "  justify-content: flex-start;",
    "  align-items: stretch;",
    "  flex-direction: row;",
    "}",
]
COLORS = {".row": SEL, "display": PROP, "justify-content": PROP, "align-items": PROP, "flex-direction": PROP,
          "block": STR, "flex": STR, "flex-start": STR, "center": STR, "space-between": STR, "space-around": STR,
          "stretch": STR, "flex-end": STR, "row": STR, "column": STR}
CX, CY, W, H = 3.55, 0.55, 5.4, 3.0
ITEM_COLS = ["#ef7b70", "#f2c14e", "#5fd4a0"]
GAP = 0.07  # drawn gap so the boxes don't merge


def css_line(src, size=22):
    """A CSS line coloured by its parts: selector, property, value."""
    t = mono(src.strip(), size, INK)
    line = src.strip()
    if ":" in line:
        prop, value = line.split(":", 1)
        part(t, line, prop).set_color(PROP)
        part(t, line, value.strip().rstrip(";")).set_color(STR)
    elif line.startswith("."):
        part(t, line, line.split()[0]).set_color(SEL)
    return t


class Flexbox(KJScene):
    def layout(self, direction, justify, align, block=False):
        """Centre, width and height of each of the 3 items."""
        left, top = CX - W / 2, CY + H / 2
        if block:
            h = 0.75
            return [(CX, top - h / 2 - i * h, W, h) for i in range(3)]
        row = direction == "row"
        L, C = (W, H) if row else (H, W)
        main = 1.15 if row else 0.8
        cross = C if align == "stretch" else (0.85 if row else 1.7)
        free = L - 3 * main
        start, gap = {"flex-start": (0, 0), "center": (free / 2, 0), "flex-end": (free, 0),
                      "space-between": (0, free / 2), "space-around": (free / 6, free / 3)}[justify]
        c_off = {"stretch": 0, "flex-start": 0, "center": (C - cross) / 2, "flex-end": C - cross}[align]
        out = []
        for i in range(3):
            m = start + i * (main + gap) + main / 2
            c = c_off + cross / 2
            if row:
                out.append((left + m, top - c, main, cross))
            else:
                out.append((left + c, top - m, cross, main))
        return out

    def items_at(self, spots):
        g = VGroup()
        for (x, y, w, h), col, name in zip(spots, ITEM_COLS, "ABC"):
            r = RoundedRectangle(width=w - 2 * GAP, height=h - 2 * GAP, corner_radius=0.1, fill_color=col, fill_opacity=1, stroke_width=0).move_to([x, y, 0])
            g.add(VGroup(r, sans(name, 30, "#222222", BOLD).move_to(r)))
        return g

    def axes(self, direction):
        left, right, top, bottom = CX - W / 2, CX + W / 2, CY + H / 2, CY - H / 2
        if direction == "row":
            main = Arrow([left, top + 0.3, 0], [right, top + 0.3, 0], buff=0, color=ACCENT, stroke_width=4, max_tip_length_to_length_ratio=0.05)
            cross = Arrow([left - 0.3, top, 0], [left - 0.3, bottom, 0], buff=0, color=FUNC, stroke_width=4, max_tip_length_to_length_ratio=0.08)
            ml = sans("main axis", 20, ACCENT, BOLD).next_to(main, UP, buff=0.08)
            cl = sans("cross axis", 20, FUNC, BOLD).rotate(PI / 2).next_to(cross, LEFT, buff=0.08)
        else:
            main = Arrow([left - 0.3, top, 0], [left - 0.3, bottom, 0], buff=0, color=ACCENT, stroke_width=4, max_tip_length_to_length_ratio=0.08)
            cross = Arrow([left, top + 0.3, 0], [right, top + 0.3, 0], buff=0, color=FUNC, stroke_width=4, max_tip_length_to_length_ratio=0.05)
            ml = sans("main axis", 20, ACCENT, BOLD).rotate(PI / 2).next_to(main, LEFT, buff=0.08)
            cl = sans("cross axis", 20, FUNC, BOLD).next_to(cross, UP, buff=0.08)
        return VGroup(main, ml, cross, cl)

    def set_value(self, k, prop, value):
        self.narrate(value.replace("-", " ") + ".", pause=0.1)
        src = f"  {prop}: {value};"
        old = self.lines[k]
        t = css_line(src).move_to(old).align_to(old, LEFT)
        self.code[k] = src
        self.play(FadeOut(old), FadeIn(t), run_time=0.35)
        self.lines[k] = t
        self.focus([k], value, run_time=0.3)

    def construct(self):
        self.title_card("CSS · FLEXBOX", "Flexbox lines boxes up for you",
                        "Two arrows explain almost everything: the main axis and the cross axis.")

        self.code_panel(CODE, {}, center=-3.75, width=6.2, top_y=2.9, size=22, step=0.5, label="CSS")
        for k, src in enumerate(CODE):
            t = css_line(src)
            t.move_to(self.lines[k]).align_to(self.lines[k], LEFT)
            self.lines[k] = t
        container = DashedVMobject(Rectangle(width=W, height=H, stroke_color=MUTED, stroke_width=2).move_to([CX, CY, 0]), num_dashes=70)
        c_label = mono(".row (the container)", 20, MUTED).next_to(container, DOWN, buff=0.12).align_to(container, LEFT)
        self.show_code(extra=[self.cap_box, container, c_label])

        state = {"direction": "row", "justify": "flex-start", "align": "stretch"}
        items = self.items_at(self.layout(block=True, **state))
        self.focus([1], "block")
        self.play(LaggedStart(*[FadeIn(i, shift=DOWN * 0.15) for i in items], lag_ratio=0.25), run_time=0.9)
        self.caption("Normally, boxes stack on top of each other.", 1.6)

        def move(rt=0.8, **kw):
            state.update(kw)
            new = self.items_at(self.layout(**state))
            self.play(*[Transform(a, b) for a, b in zip(items, new)], run_time=rt)

        # ---- display: flex ----
        self.set_value(1, "display", "flex")
        move(1.0)
        ax = self.axes("row")
        self.play(GrowArrow(ax[0]), FadeIn(ax[1]), run_time=0.6)
        self.caption("display: flex puts them in a row, along the main axis.", 1.6)
        self.play(GrowArrow(ax[2]), FadeIn(ax[3]), run_time=0.6)
        self.caption("The cross axis goes the other way, across it.", 1.6)

        # ---- justify-content ----
        self.focus([2], "justify-content")
        self.caption("justify-content moves the items along the main axis:", 0.8)
        for v in ["center", "space-between", "space-around", "flex-start"]:
            self.set_value(2, "justify-content", v)
            move(0.8, justify=v)
            self.wait(0.9)

        # ---- align-items ----
        self.focus([3], "align-items")
        self.caption("align-items moves them along the cross axis. stretch makes them fill it:", 0.8)
        for v in ["flex-start", "center", "flex-end", "center"]:
            self.set_value(3, "align-items", v)
            move(0.8, align=v)
            self.wait(0.9)
        self.set_value(2, "justify-content", "center")
        move(0.8, justify="center")
        self.caption("justify-content: center and align-items: center put them in the middle.", 2.0)

        # ---- flex-direction: column ----
        self.focus([4], "flex-direction")
        self.caption("Now change flex-direction to column...", 0.4)
        self.set_value(4, "flex-direction", "column")
        new_ax = self.axes("column")
        state["direction"] = "column"
        new = self.items_at(self.layout(**state))
        self.play(*[Transform(a, b) for a, b in zip(items, new)], Transform(ax, new_ax), run_time=1.2)
        self.caption("...and the axes swap! The main axis now goes down.", 1.8)
        for v in ["flex-start", "flex-end", "center"]:
            self.set_value(2, "justify-content", v)
            move(0.8, justify=v)
            self.wait(0.7)
        self.caption("justify-content always follows the main axis, wherever it points.", 2.6)
        self.focus(None)

        self.recap([("display: flex", "lines the children up along the main axis"),
                    ("justify-content", "moves them along the main axis"),
                    ("align-items", "moves them along the cross axis"),
                    ("flex-direction: column", "turns the main axis downwards")],
                   "Your turn: put three boxes in the bottom-right corner of a box.", code_size=24, split=-0.2)
