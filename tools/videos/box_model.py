from kj import *

CODE = [
    ".card {",
    "  width: 200px;",
    "  padding: 20px;",
    "  border: 5px solid;",
    "  margin: 30px;",
    "",
    "}",
]
# dev tools colours
C_CONTENT, C_PAD, C_BORDER, C_MARGIN = "#8cb6c0", "#c3d08b", "#e8c25a", "#f4b77e"
S = 0.02           # 1px on screen
PAD, BOR, MAR = 20 * S, 0.13, 30 * S   # border drawn a bit thicker so it can be seen
CX, CY = 3.5, 0.55
DARK = "#2a2a2a"


def rect(w, h, color):
    return Rectangle(width=w, height=h, fill_color=color, fill_opacity=1, stroke_width=0).move_to([CX, CY, 0])


class BoxModel(KJScene):
    def layers(self, content_px):
        cw, ch = content_px * S, 70 * S
        return {
            "content": rect(cw, ch, C_CONTENT),
            "padding": rect(cw + 2 * PAD, ch + 2 * PAD, C_PAD),
            "border": rect(cw + 2 * PAD + 2 * BOR, ch + 2 * PAD + 2 * BOR, C_BORDER),
            "margin": rect(cw + 2 * PAD + 2 * BOR + 2 * MAR, ch + 2 * PAD + 2 * BOR + 2 * MAR, C_MARGIN),
        }

    def construct(self):
        self.title_card("CSS · THE BOX MODEL", "Every element is a box with four layers",
                        "Watch a box grow: content, padding, border, margin.")

        colors = {".card": SEL, "width": PROP, "padding": PROP, "border": PROP, "margin": PROP,
                  "200px": NUM, "20px": NUM, "5px": NUM, "30px": NUM, "solid": STR}
        self.code_panel(CODE, colors, center=-3.75, width=6.2, top_y=3.0, size=24, step=0.52, label="CSS")
        self.show_code(extra=[self.cap_box])

        L = self.layers(200)
        L["margin"].set_fill(opacity=0)
        for k, m in enumerate(["margin", "border", "padding", "content"]):
            L[m].set_z_index(k)

        def tag(word, layer, color=DARK, size=16):
            t = sans(word, size, color, BOLD)
            t.move_to(layer.get_corner(UL) + RIGHT * (t.width / 2 + 0.08) + DOWN * (t.height / 2 + 0.05))
            t.set_z_index(10)
            return t

        # ---- content ----
        self.focus([1], "200px")
        c_txt = VGroup(sans("content", 20, DARK, BOLD), mono("200px wide", 18, DARK)).arrange(DOWN, buff=0.06).move_to(L["content"]).set_z_index(10)
        self.play(GrowFromCenter(L["content"]), run_time=0.7)
        self.play(FadeIn(c_txt), run_time=0.4)
        self.caption("width: 200px sets the content box: where the text or picture goes.", 2.2)

        # ---- padding ----
        self.focus([2], "20px")
        p_tag = tag("padding", L["padding"])
        self.play(GrowFromCenter(L["padding"]), run_time=0.8)
        self.play(FadeIn(p_tag), run_time=0.3)
        self.caption("padding adds space inside the box, around the content.", 2.0)

        # ---- border ----
        self.focus([3], "5px solid")
        def border_label(lay):
            lab = VGroup(sans("border", 18, C_BORDER, BOLD), mono("5px", 18, C_BORDER)).arrange(RIGHT, buff=0.12)
            top = lay["border"].get_top()[1]
            lab.move_to([lay["border"].get_right()[0] - lab.width / 2 - 0.1, top + MAR / 2, 0]).set_z_index(10)
            ln = Line([lab.get_left()[0] - 0.08, lab.get_y(), 0], [lab.get_left()[0] - 0.35, top - BOR / 2, 0], color=C_BORDER, stroke_width=2).set_z_index(10)
            return lab, ln
        b_lab, b_line = border_label(L)
        self.play(GrowFromCenter(L["border"]), run_time=0.8)
        self.play(Create(b_line), FadeIn(b_lab), run_time=0.4)
        self.caption("border is the line drawn around the padding.", 1.8)

        # ---- margin ----
        self.focus([4], "30px")
        m_outline = DashedVMobject(Rectangle(width=L["margin"].width, height=L["margin"].height, stroke_color=C_MARGIN, stroke_width=2.5).move_to(L["margin"]), num_dashes=60)
        self.play(L["margin"].animate.set_fill(C_MARGIN, 0.35), Create(m_outline), run_time=0.8)
        m_tag = tag("margin", L["margin"], color=C_MARGIN)
        self.play(FadeIn(m_tag), run_time=0.3)
        self.caption("margin is empty space outside the border. It pushes other boxes away.", 2.4)
        self.caption("Tip: your browser's dev tools show the box model in these same colours.", 2.0)

        # ---- how wide is it? ----
        self.focus(None)
        brace = Brace(L["border"], UP, buff=MAR + 0.08, color=INK)
        eq = VGroup(mono("200", 26, C_CONTENT), mono("+ 20 + 20", 26, C_PAD), mono("+ 5 + 5", 26, C_BORDER), mono("= 250px", 26, INK)).arrange(RIGHT, buff=0.2)
        eq.next_to(L["margin"], DOWN, buff=0.3)
        q = sans("So how wide is the box you can see?", 24, INK).next_to(brace, UP, buff=0.1)
        self.play(FadeIn(brace), FadeIn(q), run_time=0.5)
        self.caption("Careful: width is only the content. Padding and border are added on top!", 0.6)
        self.play(LaggedStart(*[FadeIn(e, shift=UP * 0.1) for e in eq], lag_ratio=0.4), run_time=1.6)
        ans = mono("250px", 26, GOLD).next_to(brace, UP, buff=0.1)
        self.play(Transform(q, ans), run_time=0.5)
        self.wait(1.8)

        # ---- box-sizing: border-box ----
        new_line = mono("box-sizing: border-box;", 24, INK, t2c={"box-sizing": PROP, "border-box": STR})
        new_line.move_to(self.lines[5]).align_to(self.lines[4], LEFT)
        self.lines[5] = new_line
        self.code[5] = "  box-sizing: border-box;"
        self.play(FadeIn(new_line, shift=RIGHT * 0.2), run_time=0.6)
        self.focus([5], "border-box")
        self.caption("Most sites add box-sizing: border-box. Watch what changes:", 0.6)
        N = self.layers(150)
        N["margin"].set_fill(C_MARGIN, 0.35)
        new_outline = DashedVMobject(Rectangle(width=N["margin"].width, height=N["margin"].height, stroke_color=C_MARGIN, stroke_width=2.5).move_to(N["margin"]), num_dashes=60)
        new_c = VGroup(sans("content", 20, DARK, BOLD), mono("150px wide", 18, DARK)).arrange(DOWN, buff=0.06).move_to(N["content"]).set_z_index(10)
        new_brace = Brace(N["border"], UP, buff=MAR + 0.08, color=INK)
        new_eq = VGroup(mono("150", 26, C_CONTENT), mono("+ 20 + 20", 26, C_PAD), mono("+ 5 + 5", 26, C_BORDER), mono("= 200px", 26, INK)).arrange(RIGHT, buff=0.2).move_to(eq)
        self.play(*[Transform(L[m], N[m]) for m in L], Transform(m_outline, new_outline), Transform(c_txt, new_c),
                  Transform(brace, new_brace), q.animate.next_to(new_brace, UP, buff=0.1),
                  p_tag.animate.move_to(N["padding"].get_corner(UL) + RIGHT * (p_tag.width / 2 + 0.08) + DOWN * (p_tag.height / 2 + 0.05)),
                  m_tag.animate.move_to(N["margin"].get_corner(UL) + RIGHT * (m_tag.width / 2 + 0.08) + DOWN * (m_tag.height / 2 + 0.05)),
                  *[Transform(a, b) for a, b in zip((b_lab, b_line), border_label(N))],
                  run_time=1.4)
        self.play(Transform(eq, new_eq), Transform(q, mono("200px", 26, GOLD).next_to(new_brace, UP, buff=0.1)), run_time=0.7)
        self.caption("Now width means the whole visible box. The content shrinks to fit: 200px wide.", 3.0)

        self.recap([("content", "the text or picture inside"),
                    ("padding", "space inside the border"),
                    ("border", "the line around the padding"),
                    ("margin", "space outside, pushes others away"),
                    ("box-sizing: border-box", "width includes padding and border")],
                   "Your turn: width 100px, padding 10px, border 2px. How wide is it?", code_size=24, split=-0.4)
