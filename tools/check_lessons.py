# Checks lessons in a real browser: runs every example, and for every task and exercise
# confirms the starter code FAILS and the solution PASSES.
# It opens each topic on one page (#slug-all, #slug-all-exercises), not the step-by-step lesson view.
# Usage: npm run build && npx vite preview --port 4173   (in another terminal)
#        python3 tools/check_lessons.py 01-what-is-javascript,02-variables [--kids]
# Needs: pip install playwright && python -m playwright install chromium
import asyncio, json, sys
from playwright.async_api import async_playwright
KIDS = '--kids' in sys.argv
args = [a for a in sys.argv[1:] if a != '--kids']
BASE = args[1] if len(args) > 1 else 'http://localhost:4173/'
SLUGS = args[0].split(',')
INIT = """
(() => { if (sessionStorage.getItem('jsq.checker')) return; sessionStorage.setItem('jsq.checker', '1');
 const a = {}; for (const s of %s) for (const p of ['', 'kids/']) for (let i = 1; i <= 15; i++) { a[p + s + ':try' + i] = 5; a[p + s + ':ex' + i] = 5; }
 localStorage.setItem('jsq.progress.v1', JSON.stringify({ lessons: {}, exercises: {}, attempts: a }));
 localStorage.setItem('jsq.mode', JSON.stringify(%s)); })();
""" % (json.dumps(SLUGS), json.dumps('kids' if KIDS else 'coder'))
async def solve(pg, t, label):
    await (await t.query_selector('.task-actions .btn.run')).click(); await pg.wait_for_timeout(600)
    starter_ok = await t.eval_on_selector_all('.results .celebrate','e=>e.length')
    errline = await t.eval_on_selector_all('.output-lines li.error','e=>e.length')
    sol = await t.query_selector('details.solution')
    if not sol: print(f'  !! {label}: no solution shown'); return
    await sol.evaluate('d=>d.open=true'); await pg.wait_for_timeout(120)
    code = await t.eval_on_selector('.solution pre','e=>e.innerText')
    await (await t.query_selector('.cm-content')).click()
    await pg.keyboard.press('Control+A'); await pg.keyboard.press('Delete'); await pg.keyboard.insert_text(code)
    await (await t.query_selector('.task-actions .btn.run')).click(); await pg.wait_for_timeout(700)
    for _ in range(16):  # some checks wait for timers or pretend web requests: give them up to 8 more seconds
        if await t.eval_on_selector_all('.results .celebrate, .results li.bad','e=>e.length'): break
        await pg.wait_for_timeout(500)
    ok = await t.eval_on_selector_all('.results .celebrate','e=>e.length')
    bad = await t.eval_on_selector_all('.results li.bad','e=>e.map(x=>x.innerText.replace(/\\n/g," / "))')
    flag = '' if (ok and not starter_ok) else '   <<<<< PROBLEM'
    print(f'  {label}: starter passes={bool(starter_ok)} | solution passes={bool(ok)} {bad[:2]}{flag}')
async def set_editor(pg, t, text):
    await (await t.query_selector('.cm-content')).click()
    await pg.keyboard.press('Control+A'); await pg.keyboard.press('Delete'); await pg.keyboard.insert_text(text)
async def wait_results(pg, t):
    for _ in range(18):
        if await t.eval_on_selector_all('.results .celebrate, .results li.bad','e=>e.length'): return
        await pg.wait_for_timeout(500)
async def solve_project(pg):
    # Projects: for each milestone, "start this milestone over" must FAIL the checks, the solution's three files must PASS.
    n = await pg.eval_on_selector_all('.ex-item','e=>e.length')
    for k in range(n):
        t = await pg.query_selector('.ex-main section.task')
        title = await t.eval_on_selector('h3','e=>e.innerText')
        btns = await t.query_selector_all('.task-actions .btn')
        for b in btns:
            if 'over' in (await b.inner_text()):
                await b.click(); await pg.wait_for_timeout(100); await b.click(); await pg.wait_for_timeout(500); break
        await (await t.query_selector('.task-actions .btn.run')).click(); await pg.wait_for_timeout(600); await wait_results(pg, t)
        starter_ok = await t.eval_on_selector_all('.results .celebrate','e=>e.length')
        sol = await t.query_selector('details.solution')
        if not sol: print(f'  !! M{k+1} {title}: no solution shown'); return
        await sol.evaluate('d=>d.open=true'); await pg.wait_for_timeout(150)
        files = await t.eval_on_selector_all('.solution pre[data-file]','e=>Object.fromEntries(e.map(x=>[x.dataset.file,x.innerText]))')
        for key, text in files.items():
            await (await t.query_selector('.file-tab.' + key)).click(); await pg.wait_for_timeout(150)
            await set_editor(pg, t, text)
        await (await t.query_selector('.task-actions .btn.run')).click(); await pg.wait_for_timeout(700); await wait_results(pg, t)
        ok = await t.eval_on_selector_all('.results .celebrate','e=>e.length')
        bad = await t.eval_on_selector_all('.results li.bad','e=>e.map(x=>x.innerText.replace(/\\n/g," / "))')
        errs = await t.eval_on_selector_all('.output-lines li.error','e=>e.map(x=>x.innerText.split("\\n")[0])')
        flag = '' if (ok and not starter_ok) else '   <<<<< PROBLEM'
        print(f'  M{k+1} {title}: start passes={bool(starter_ok)} | solution passes={bool(ok)} {bad[:2]} {errs[:2]}{flag}')
        nx = await t.query_selector('.btn.next')
        if nx: await nx.click(); await pg.wait_for_timeout(500)
    print('  milestones done:', await pg.eval_on_selector_all('.ex-item.done','e=>e.length'), '/', n)
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(); ctx = await b.new_context(viewport={'width':1280,'height':900}); await ctx.add_init_script(INIT)
        pg = await ctx.new_page()
        for s in SLUGS:
            print('==', s)
            await pg.goto(BASE+'#'+s+'-all'); await pg.wait_for_timeout(900)
            for i,e in enumerate(await pg.query_selector_all('figure.example')):
                await (await e.query_selector('.btn')).click(); await pg.wait_for_timeout(450)
                lines = await e.eval_on_selector_all('.output-lines li','x=>x.map(y=>y.innerText.split("\\n")[0])')
                print(f'  ex{i+1}:', lines)
            for i,t in enumerate(await pg.query_selector_all('section.task')):
                await solve(pg, t, f'try{i+1} ' + await t.eval_on_selector('h3','e=>e.innerText'))
            await pg.goto(BASE+'#'+s+'-all-exercises'); await pg.wait_for_timeout(800)
            if await pg.query_selector('.file-tabs'):
                await solve_project(pg); continue
            n = await pg.eval_on_selector_all('.ex-item','e=>e.length')
            for k in range(n):
                t = await pg.query_selector('.ex-main section.task')
                await solve(pg, t, f'E{k+1} ' + await t.eval_on_selector('h3','e=>e.innerText'))
                nx = await t.query_selector('.btn.next')
                if nx: await nx.click(); await pg.wait_for_timeout(350)
            print('  solved in menu:', await pg.eval_on_selector_all('.ex-item.done','e=>e.length'), '/', n)
        await b.close()
asyncio.run(main())
