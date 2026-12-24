# Puts the Test knowledge cases from tools/cases/*.txt into the lesson files: a "--- case" section in each ```exercise.
# A case is the story the learner reads in Test knowledge; the numbered steps become help in the hint panel.
# Run again after editing: it replaces the cases it writes.     python3 tools/add_cases.py [file-name-start]
#
# Format:   @ 06-if-else        (Coder)     @k 06-if-else   (Kids)
#           1. The case for exercise 1, in Markdown. Lines that start with 2 spaces continue it
#             (an empty indented line starts a new paragraph).
#
# Check: every `code` bit in an exercise's steps and prompt (names, values, exact text) should appear in its case,
# so the case asks for everything the tests check. Missing bits are listed; syntax words like `if` are skipped.
import glob, os, re, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DIRS = {'js': 'src/lessons', 'html': 'src/lessons/html', 'css': 'src/lessons/css', 'git': 'src/lessons/git', 'a11y': 'src/lessons/a11y'}
SKIP = set('''if else for while let const var function return switch case break default continue true false null undefined
=== !== == != && || ! ++ -- += -= *= ** % > < >= <= => ? : ... new class this try catch finally async await of in typeof
console.log console.log() .push() .length () {} [] ; , . + - * / = < > git'''.split())

def parse(path):
    out, cur, num = {}, None, None
    for raw in open(path).read().split('\n'):
        if raw.startswith('@'):
            cur = (raw.split(None, 1)[1].strip(), raw.startswith('@k')); out[cur] = {}; num = None
        elif re.match(r'^\d+\. ', raw) and cur:
            num = int(raw.split('.', 1)[0]); out[cur][num] = raw.split('. ', 1)[1].rstrip()
        elif raw.startswith('  ') and num is not None:
            out[cur][num] += '\n' + (raw[2:] if raw.strip() else '')
    return out

def code_bits(text):
    return [b for b in re.findall(r'`([^`]+)`', text) if b.strip() not in SKIP and not re.fullmatch(r'[\W_]+', b)]

QUIET = '--quiet' in sys.argv

def main():
    args = [a for a in sys.argv[1:] if a != '--quiet']
    pick = args[0] if args else ''
    n = warn = 0
    for src in sorted(glob.glob(os.path.join(ROOT, 'tools/cases/*.txt'))):
        name = os.path.basename(src)
        if not name.startswith(pick): continue
        course = name.split('_')[0]
        for (slug, kids), cases in parse(src).items():
            path = os.path.join(ROOT, DIRS[course], 'kids' if kids else '', slug + '.md')
            text = open(path).read()
            k = 0
            def put(m):
                nonlocal k, n, warn
                k += 1
                body = re.sub(r'\n--- case\n.*?(?=\n--- )', '', m.group(1), flags=re.S)
                if k not in cases: return '```exercise\n' + body + '\n```'
                story = cases[k].strip()
                steps = ''.join(re.findall(r'--- (?:steps|prompt)\n(.*?)(?=\n--- |\Z)', body, re.S))
                low = story.lower()
                missing = [b for b in code_bits(steps) if b.lower() not in low and b.strip('"').lower() not in low]
                tests = (re.search(r'--- tests\n(.*?)(?=\n--- |\Z)', body, re.S) or [None, ''])[1]
                # The tests check that the code uses these: the case must ask for them.
                needs = [t.replace('\\"', '"') for t in re.findall(r'source\(\)[^;]*?\.includes\(\s*"((?:[^"\\]|\\.)*)"', tests)]
                squash = lambda x: re.sub(r'[\s.()]', '', x.lower())
                must = [t for t in needs if squash(t) and squash(t) not in squash(story)]
                if must:
                    warn += 1; print(f'  !! {name} {slug}{" (kids)" if kids else ""} E{k}: the tests check for {must}, the case should ask for it')
                elif missing and not QUIET:
                    warn += 1; print(f'  ?? {name} {slug}{" (kids)" if kids else ""} E{k}: case doesn\'t mention {missing}')
                n += 1
                return '```exercise\n' + re.sub(r'(--- title\n[^\n]*)', lambda t: t.group(1) + '\n--- case\n' + story, body, count=1) + '\n```'
            text = re.sub(r'```exercise\n(.*?)\n```', put, text, flags=re.S)
            open(path, 'w').write(text)
    print(f'{n} cases written, {warn} with details to double-check')

if __name__ == '__main__':
    main()
