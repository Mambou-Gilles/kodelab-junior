from kj import *

CODE_A = [
    'console.log("1. Start");',
    "setTimeout(() => {",
    '  console.log("3. Timer done");',
    "}, 1000);",
    'console.log("2. End");',
]
CODE_B = [
    "async function loadJoke() {",
    '  console.log("Asking the server...");',
    "  const res = await fetch(jokeUrl);",
    "  const joke = await res.json();",
    "  console.log(joke.setup);",
    "}",
    "loadJoke();",
    'console.log("Meanwhile...");',
]
COLORS = {"console": FUNC, ".log": FUNC, "setTimeout": FUNC, "=>": KEY, "1000": NUM,
          '"1. Start"': STR, '"3. Timer done"': STR, '"2. End"': STR, '"Asking the server..."': STR, '"Meanwhile..."': STR,
          "async": KEY, "function": KEY, "await": KEY, "const": KEY, "loadJoke": FUNC, "fetch": FUNC, ".json": FUNC}
RX = 3.65


class AsyncOrder(KJScene):
    def chip(self, word, color=FUNC, w=3.6):
        t = mono(word, 21, color)
        c = card(max(w, t.width + 0.5), 0.62, fill="#22304a", stroke=color, r=0.14, sw=2)
        return VGroup(c, t.move_to(c))

    def construct(self):
        self.title_card("JAVASCRIPT · TIMERS AND ASYNC", "Why does the console print in a strange order?",
                        "JavaScript doesn't wait around. Watch what it does instead.")

        # ---- right side: running now + waiting ----
        run_card = card(5.0, 1.45, r=0.22, sw=2).move_to([RX, -1.45, 0])
        run_label = sans("Running now", 20, MUTED).next_to(run_card, UP, buff=0.1).align_to(run_card, LEFT).shift(RIGHT * 0.15)
        wait_card = card(5.0, 2.35, fill="#232428", r=0.22, sw=2).move_to([RX, 1.75, 0])
        wait_card.set_stroke(LINE, 2)
        wait_label = sans("Waiting", 20, MUTED).next_to(wait_card, UP, buff=0.1).align_to(wait_card, LEFT).shift(RIGHT * 0.15)
        running = mono("your code, top to bottom", 22, INK).move_to(run_card)

        self.code_panel(CODE_A, COLORS, center=-3.35, width=7.3, top_y=3.3, step=0.45)
        con = card(7.3, 1.45, fill="#161719", r=0.22).move_to([-3.35, -2.0, 0])
        con_label = sans("Console", 20, MUTED).next_to(con, UP, buff=0.08).align_to(con, LEFT).shift(RIGHT * 0.15)
        self.show_code(extra=[con, con_label, self.cap_box, run_card, run_label, wait_card, wait_label])
        self.play(FadeIn(running), run_time=0.4)
        outs = []

        def say(words, color=INK):
            t = mono(words, 23, color)
            if t.width > con.width - 0.7:
                t.scale_to_fit_width(con.width - 0.7)
            t.move_to([0, con.get_top()[1] - 0.32 - 0.38 * len(outs), 0]).align_to(con, LEFT).shift(RIGHT * 0.4)
            outs.append(t)
            return t

        # ---- Part A: setTimeout ----
        self.focus([0])
        self.play(FadeIn(say("1. Start"), shift=RIGHT * 0.2), run_time=0.5)
        self.caption("JavaScript runs your code from top to bottom.", 1.4)

        self.focus([1, 3], "setTimeout")
        cb = self.chip('() => log("3. Timer done")', w=3.9)
        cb.move_to(self.lines[2]).set_opacity(0)
        clock = Circle(radius=0.42, color=GOLD, stroke_width=3).move_to([RX - 1.75, 1.45, 0])
        t = ValueTracker(1000)
        hand = always_redraw(lambda: Sector(radius=0.4, angle=-TAU * (t.get_value() / 1000), start_angle=PI / 2, fill_color=GOLD, fill_opacity=0.35, stroke_width=0).move_arc_center_to(clock.get_center()))
        ms = always_redraw(lambda: mono(f"{int(round(t.get_value()))} ms", 24, GOLD).next_to(clock, RIGHT, buff=0.3))
        self.play(cb.animate.set_opacity(1).move_to([RX + 0.25, 2.45, 0]), run_time=0.9)
        self.play(FadeIn(clock), FadeIn(hand), FadeIn(ms), run_time=0.4)
        self.caption("setTimeout puts the function aside to wait 1000 ms (1 second)...", 1.4)
        self.caption("...and JavaScript does NOT stop. It moves on straight away.", 0.4)
        self.focus([4], run_time=0.4)
        self.play(FadeIn(say("2. End"), shift=RIGHT * 0.2), t.animate.set_value(620), run_time=1.2, rate_func=linear)
        self.play(t.animate.set_value(0), run_time=2.2, rate_func=linear)
        self.caption("The time is up! Now the function is called back.", 0.3)
        self.play(cb.animate.move_to(run_card), FadeOut(running), FadeOut(clock), FadeOut(hand), FadeOut(ms), run_time=0.8)
        self.focus([2])
        self.play(FadeIn(say("3. Timer done", MINT), shift=RIGHT * 0.2), run_time=0.5)
        self.caption("That's why 2. End prints before 3. Timer done.", 2.6)

        # ---- Part B: fetch + await ----
        self.focus(None)
        self.play(FadeOut(self.lines), FadeOut(self.code_card), FadeOut(self.code_label), FadeOut(self.hl),
                  *[FadeOut(o) for o in outs], FadeOut(cb), run_time=0.6)
        outs.clear()
        self.mark = None
        self.code_panel(CODE_B, COLORS, center=-3.35, width=7.3, top_y=3.3, step=0.45)
        running = mono("your code, top to bottom", 22, INK).move_to(run_card)
        self.show_code(extra=[running])
        self.caption("Now the same idea with a server: fetch and await.", 1.4)

        self.focus([6], "loadJoke()")
        fn = self.chip("loadJoke", w=2.4).move_to(run_card)
        self.play(FadeOut(running), FadeIn(fn, scale=0.8), run_time=0.5)
        self.focus([1])
        self.play(FadeIn(say("Asking the server..."), shift=RIGHT * 0.2), run_time=0.5)

        self.focus([2], "await fetch(jokeUrl)")
        server = card(1.5, 1.3, fill=BG, r=0.16, sw=2).move_to([RX + 1.6, 1.75, 0])
        server_t = VGroup(sans("server", 20, MUTED), mono("api", 22, STR)).arrange(DOWN, buff=0.1).move_to(server)
        self.play(FadeIn(server), FadeIn(server_t), run_time=0.4)
        paused = VGroup(fn.copy(), sans("paused", 18, GOLD)).arrange(DOWN, buff=0.08)
        paused.move_to([RX - 1.15, 1.75, 0])
        self.play(Transform(fn, paused[0]), FadeIn(paused[1]), run_time=0.8)
        line = DashedLine(fn.get_right() + RIGHT * 0.1, server.get_left() + LEFT * 0.1, color=MUTED, dash_length=0.1)
        dot = Dot(color=GOLD, radius=0.08).move_to(line.get_start())
        self.play(Create(line), run_time=0.3)
        self.play(dot.animate.move_to(line.get_end()), run_time=0.7)
        self.caption("await pauses only loadJoke, while it waits for the server.", 1.6)

        main = mono("your code, top to bottom", 22, INK).move_to(run_card)
        self.focus([7])
        self.play(FadeIn(main), run_time=0.3)
        self.play(FadeIn(say("Meanwhile..."), shift=RIGHT * 0.2), run_time=0.5)
        self.caption("The rest of the code keeps going in the meantime.", 1.8)

        reply = mono("{ setup: … }", 20, STR).move_to(server.get_left() + LEFT * 0.5 + UP * 0.35)
        self.play(dot.animate.move_to(line.get_start()), FadeIn(reply, shift=LEFT * 0.3), run_time=0.8)
        self.caption("The answer arrives, so loadJoke carries on from where it paused.", 0.6)
        back = self.chip("loadJoke", w=2.4).move_to(run_card)
        self.play(FadeOut(main), FadeOut(paused[1]), FadeOut(line), FadeOut(dot), FadeOut(reply), Transform(fn, back), run_time=0.8)
        self.focus([3], run_time=0.35)
        self.focus([4])
        self.play(FadeIn(say("Why do programmers prefer dark mode?", MINT), shift=RIGHT * 0.2), run_time=0.6)
        self.wait(1.0)
        self.caption("Same idea as the timer: the slow part waits, everything else goes on.", 2.8)

        self.recap([("setTimeout(fn, 1000)", "fn waits, the next lines run first"),
                    ("await fetch(url)", "pauses only this async function"),
                    ("the rest of your code", "keeps going while it waits"),
                    ("the answer arrives", "it carries on where it paused")],
                   'Your turn: use setTimeout to print "Go!" after 2 seconds.', code_size=24, split=0.1)
