# Checks lessons in a real browser: runs every example, and for every task and exercise
# confirms the starter code FAILS and the solution PASSES.
# Usage: npm run build && npx vite preview --port 4173   (in another terminal)
#        python3 tools/check_lessons.py 01-what-is-javascript,02-variables
# Needs: pip install playwright && python -m playwright install chromium
import asyncio, json, sys
from playwright.async_api import async_playwright
BASE = sys.argv[2] if len(sys.argv) > 2 else 'http://localhost:4173/'
SLUGS=sys.argv[1].split(',')
INIT = """
(() => { const a = {}; for (const s of %s) for (let i = 1; i <= 15; i++) { a[s + ':try' + i] = 3; a[s + ':ex' + i] = 3; }
 localStorage.setItem('jsq.progress.v1', JSON.stringify({ lessons: {}, exercises: {}, attempts: a })); })();
""" % json.dumps(SLUGS)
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
    ok = await t.eval_on_selector_all('.results .celebrate','e=>e.length')
    bad = await t.eval_on_selector_all('.results li.bad','e=>e.map(x=>x.innerText.replace(/\\n/g," / "))')
    flag = '' if (ok and not starter_ok) else '   <<<<< PROBLEM'
    print(f'  {label}: starter passes={bool(starter_ok)} | solution passes={bool(ok)} {bad[:2]}{flag}')
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(); ctx = await b.new_context(viewport={'width':1280,'height':900}); await ctx.add_init_script(INIT)
        pg = await ctx.new_page()
        for s in SLUGS:
            print('==', s)
            await pg.goto(BASE+'#'+s); await pg.wait_for_timeout(900)
            for i,e in enumerate(await pg.query_selector_all('figure.example')):
                await (await e.query_selector('.btn')).click(); await pg.wait_for_timeout(450)
                lines = await e.eval_on_selector_all('.output-lines li','x=>x.map(y=>y.innerText.split("\\n")[0])')
                print(f'  ex{i+1}:', lines)
            for i,t in enumerate(await pg.query_selector_all('section.task')):
                await solve(pg, t, f'try{i+1} ' + await t.eval_on_selector('h3','e=>e.innerText'))
            await pg.goto(BASE+'#'+s+'-exercises'); await pg.wait_for_timeout(800)
            n = await pg.eval_on_selector_all('.ex-item','e=>e.length')
            for k in range(n):
                t = await pg.query_selector('.ex-main section.task')
                await solve(pg, t, f'E{k+1} ' + await t.eval_on_selector('h3','e=>e.innerText'))
                nx = await t.query_selector('.btn.next')
                if nx: await nx.click(); await pg.wait_for_timeout(350)
            print('  solved in menu:', await pg.eval_on_selector_all('.ex-item.done','e=>e.length'), '/', n)
        await b.close()
asyncio.run(main())
