from kj import *

P1 = [".two {", "  position: relative;", "  top: 20px;", "  left: 30px;", "}"]
P2 = [".card {", "", "}", ".badge {", "  position: absolute;", "  top: 10px;", "  right: 10px;", "}"]
P3 = [".menu {", "  position: sticky;", "  top: 0;", "}", ".help {", "  position: fixed;", "  bottom: 20px;", "  right: 20px;", "}"]
COLORS = {".two": SEL, ".card": SEL, ".badge": SEL, ".menu": SEL, ".help": SEL, "position": PROP, "top": PROP,
          "left": PROP, "right": PROP, "bottom": PROP, "relative": STR, "absolute": STR, "sticky": STR, "fixed": STR,
          "20px": NUM, "30px": NUM, "10px": NUM}
PX, PW, PTOP, PBOT = 3.95, 5.8, 2.75, -2.15
CTOP = PTOP - 0.42          # where the page's content starts
S = 0.015                   # 1px


def bar(w, h=0.16, color=LINE):
    return RoundedRectangle(width=w, height=h, corner_radius=h / 2, fill_color=color, fill_opacity=1, stroke_width=0)


class CssPosition(KJScene):
    def page(self):
        frame = card(PW, PTOP - PBOT, r=0.18).move_to([PX, (PTOP + PBOT) / 2, 0]).set_z_index(-2)
        top = RoundedRectangle(width=PW, height=0.42, corner_radius=0.18, fill_color=LINE, fill_opacity=1, stroke_width=0)
        top.move_to([PX, PTOP - 0.21, 0])
        flat = Rectangle(width=PW, height=0.2, fill_color=LINE, fill_opacity=1, stroke_width=0).move_to([PX, PTOP - 0.32, 0])
        dots = VGroup(*[Dot(radius=0.06, color=c) for c in (ACCENT, GOLD, MINT)]).arrange(RIGHT, buff=0.12)
        dots.move_to(top).align_to(top, LEFT).shift(RIGHT * 0.25)
        bar_ = VGroup(top, flat, dots).set_z_index(6)
        return frame, bar_

    def new_panel(self, code, step=0.5):
        if hasattr(self, "code_card"):
            gone = [FadeOut(VGroup(self.code_card, self.code_label, self.lines)), FadeOut(self.hl)]
            if self.mark is not None:
                gone.append(FadeOut(self.mark))
                self.mark = None
            self.play(*gone, run_time=0.4)
        self.code_panel(code, COLORS, center=-3.6, width=5.6, top_y=3.0, size=24, step=step, label="CSS")
        self.show_code()

    def construct(self):
        self.title_card("CSS · POSITION", "Where does my box go?",
                        "static, relative, absolute, fixed and sticky in one minute.")
        frame, topbar = self.page()
        self.play(FadeIn(frame), FadeIn(topbar), FadeIn(self.cap_box), run_time=0.5)

        # ---- normal flow ----
        bx = PX - 0.6
        boxes = VGroup()
        for k, (name, col) in enumerate((("one", FUNC), ("two", GOLD), ("three", MINT))):
            b = card(3.6, 0.65, fill=CARD, stroke=col, r=0.1, sw=2.5).move_to([bx, CTOP - 0.55 - k * 0.85, 0])
            boxes.add(VGroup(b, mono(name, 20, col).move_to(b)))
        boxes[1].set_z_index(2)
        self.play(LaggedStart(*[FadeIn(b, shift=DOWN * 0.15) for b in boxes], lag_ratio=0.3), run_time=1.0)
        self.caption("Normally, boxes sit one after another, top to bottom. That's position: static.", 1.0)

        # ---- relative ----
        self.new_panel(P1)
        self.focus([1], "relative")
        ghost = DashedVMobject(boxes[1][0].copy().set_fill(opacity=0).set_stroke(GOLD, 2, 0.6), num_dashes=40).set_z_index(-1)
        self.add(ghost)
        self.caption("relative lets you nudge a box from where it would normally be.", 0.2)
        self.focus([2, 3])
        self.play(boxes[1].animate.shift(RIGHT * 30 * S + DOWN * 20 * S), run_time=1.0)
        self.caption("top: 20px pushes it down. left: 30px pushes it right.", 0.6)
        self.play(Indicate(ghost, color=GOLD, scale_factor=1.0), run_time=0.8)
        self.caption("Its old spot stays saved, so box three doesn't move up.", 1.2)
        self.play(FadeOut(boxes), FadeOut(ghost), run_time=0.4)

        # ---- absolute ----
        self.new_panel(P2, step=0.46)
        cd = card(4.4, 2.1, r=0.16, stroke=FUNC, sw=2).move_to([PX - 0.25, CTOP - 1.4, 0])
        title = sans("Robo Zap", 24, INK, BOLD).move_to(cd.get_corner(UL) + RIGHT * 0.25 + DOWN * 0.35, aligned_edge=UL)
        badge = VGroup(RoundedRectangle(width=0.95, height=0.42, corner_radius=0.21, fill_color=ACCENT, fill_opacity=1, stroke_width=0),
                       sans("NEW", 18, INK, BOLD))
        badge[1].move_to(badge[0])
        badge.next_to(title, DOWN, buff=0.2).align_to(title, LEFT)
        lines = VGroup(bar(3.4), bar(2.6)).arrange(DOWN, buff=0.18, aligned_edge=LEFT).next_to(badge, DOWN, buff=0.22).align_to(title, LEFT)
        below = VGroup(bar(4.6), bar(3.8), bar(4.2)).arrange(DOWN, buff=0.22, aligned_edge=LEFT).next_to(cd, DOWN, buff=0.35).align_to(cd, LEFT)
        lab = sans(".card", 16, FUNC).next_to(cd, UP, buff=0.05).align_to(cd, LEFT)
        self.play(FadeIn(cd), FadeIn(title), FadeIn(badge), FadeIn(lines), FadeIn(below), FadeIn(lab), run_time=0.6)
        self.caption("Here's a card with a NEW badge inside it. Let's pin the badge to a corner.", 0.6)

        self.focus([4], "absolute")
        self.caption("absolute takes the box out of the flow. The text below moves up into its space.", 0.2)
        self.play(badge.animate.set_opacity(0.35), lines.animate.shift(UP * 0.62), run_time=0.7)
        self.focus([5, 6])
        page_corner = [PX + PW / 2 - 10 * S * 2 - badge.width / 2, CTOP - 10 * S * 2 - badge.height / 2, 0]
        self.catch_up()
        self.play(badge.animate.set_opacity(1).move_to(page_corner), run_time=0.9)
        self.caption("Then top and right place it... but against what? It flew to the page corner!", 0.4)
        self.caption("absolute goes by the nearest parent that has a position. None here, so: the page.", 1.0)

        self.focus([1])
        fix = mono("position: relative;", 24, INK, t2c={"position": PROP, "relative": STR})
        fix.move_to(self.lines[1]).align_to(self.lines[0], LEFT).shift(RIGHT * 0.5)
        self.lines[1] = fix
        self.code[1] = "  position: relative;"
        self.play(FadeIn(fix, shift=RIGHT * 0.2), run_time=0.5)
        self.focus([1], "relative")
        card_corner = [cd.get_right()[0] - 10 * S * 2 - badge.width / 2, cd.get_top()[1] - 10 * S * 2 - badge.height / 2, 0]
        self.catch_up()
        self.play(badge.animate.move_to(card_corner), cd.animate.set_stroke(GOLD, 3), run_time=0.9)
        self.caption("Give the card position: relative, and the badge sticks to the card's corner instead.", 1.4)
        self.caption("That's the trick: relative on the parent, absolute on the child.", 1.2)
        self.play(FadeOut(VGroup(cd, title, badge, lines, below, lab)), run_time=0.4)

        # ---- sticky and fixed ----
        self.new_panel(P3, step=0.44)
        scroll = ValueTracker(0)
        hero = card(4.9, 1.0, r=0.12).move_to([PX, CTOP - 0.65, 0])
        hero_t = sans("Welcome to Robo Arena", 22, INK, BOLD).move_to(hero)
        menu = VGroup(Rectangle(width=PW - 0.02, height=0.48, fill_color="#3a3226", fill_opacity=1, stroke_width=0),
                      mono(".menu", 18, GOLD)).set_z_index(4)
        menu[1].move_to(menu[0])
        menu_y0 = CTOP - 1.45
        menu.move_to([PX, menu_y0, 0])
        rows = VGroup(*[card(4.9, 0.6, r=0.1) for _ in range(9)]).arrange(DOWN, buff=0.22).next_to(menu, DOWN, buff=0.25)
        content = VGroup(hero, hero_t, rows)
        c0 = content.get_center()
        content.add_updater(lambda m: m.move_to(c0 + UP * scroll.get_value()))
        for r in rows:
            r.add_updater(lambda m: m.set_opacity(1 if m.get_y() > PBOT - 0.3 else 0))
        menu.add_updater(lambda m: m.move_to([PX, min(menu_y0 + scroll.get_value(), CTOP - 0.24), 0]))
        cover_t = Rectangle(width=PW + 0.4, height=1.6, fill_color=BG, fill_opacity=1, stroke_width=0).move_to([PX, PTOP + 0.8, 0]).set_z_index(5)
        cover_b = Rectangle(width=PW + 0.4, height=0.78, fill_color=BG, fill_opacity=1, stroke_width=0).move_to([PX, PBOT - 0.39, 0]).set_z_index(5)
        edge = Line([PX - PW / 2 + 0.18, PBOT, 0], [PX + PW / 2 - 0.18, PBOT, 0], color=LINE, stroke_width=1.5).set_z_index(6)
        help_btn = VGroup(Circle(radius=0.3, fill_color=MINT, fill_opacity=1, stroke_width=0), sans("?", 26, BG, BOLD)).set_z_index(7)
        help_btn.move_to([PX + PW / 2 - 20 * S * 2 - 0.3, PBOT + 20 * S * 2 + 0.3, 0])
        self.add(cover_t, cover_b, edge)
        self.play(FadeIn(content), FadeIn(menu), run_time=0.5)
        self.focus([5], "fixed")
        self.play(FadeIn(help_btn, scale=0.6), run_time=0.4)
        self.caption("fixed pins a box to the screen. sticky waits until you scroll to it.", 0.2)
        self.focus([1], "sticky")
        self.play(scroll.animate.set_value(3.2), run_time=3.2, rate_func=smooth)
        self.caption("Scroll down: the help button never moves, and the menu sticks once it reaches the top.", 0.4)
        self.play(scroll.animate.set_value(0.6), run_time=1.6, rate_func=smooth)
        self.play(scroll.animate.set_value(3.6), run_time=1.8, rate_func=smooth)
        self.wait(0.6)
        content.clear_updaters()
        menu.clear_updaters()
        for r in rows:
            r.clear_updaters()
        self.focus(None)

        self.recap([("static", "the normal flow, one after another"),
                    ("relative", "nudge it; its old spot is kept"),
                    ("absolute", "placed inside the nearest positioned parent"),
                    ("fixed", "stuck to the screen"),
                    ("sticky", "sticks when you scroll to it")],
                   "Your turn: pin a close button to the top right of a card.", code_size=26, split=-2.4, left=-5.6)
