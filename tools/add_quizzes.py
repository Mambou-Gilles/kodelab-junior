# Puts the practice questions from tools/quizzes/*.txt into the lesson files, at the end of the section they belong to.
# Run it again after editing a .txt file: it first removes every ```quiz block from the lessons it touches.
#   python3 tools/add_quizzes.py            (all files)      python3 tools/add_quizzes.py js_coder   (files whose name starts with that)
#
# Format of a .txt file:
#   @ 06-if-else            the lesson (Coder version); "@k 06-if-else" for the Kids version
#   # Comparing values      the section: the start of its ## heading (backticks and case don't matter)
#   ? output | What does this print?      a question: kind (choice, output or fill) | the question
#     let x = 2;                           code shown with the question: lines indented by 2 spaces
#   = `5`                                  the right answer
#   x `4`                                  a wrong answer (one per line)
#   ! Why the answer is right.             optional explanation
#   in css                                 optional: the code's language when it isn't the course's
import glob, os, re, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DIRS = {'js': 'src/lessons', 'html': 'src/lessons/html', 'css': 'src/lessons/css', 'git': 'src/lessons/git', 'a11y': 'src/lessons/a11y'}
norm = lambda s: re.sub(r'[`*]', '', s).strip().lower()

def parse(path):
    lessons, cur, sec, q = {}, None, None, None
    for raw in open(path).read().split('\n'):
        if raw.startswith('@'):
            kids = raw.startswith('@k')
            cur = (raw.split(None, 1)[1].strip(), kids); lessons.setdefault(cur, {}); sec = None; q = None
        elif raw.startswith('# '):
            sec = raw[2:].strip(); lessons[cur].setdefault(sec, []); q = None
        elif raw.startswith('? '):
            kind, text = raw[2:].split('|', 1)
            q = {'kind': kind.strip(), 'question': text.strip(), 'code': [], 'right': None, 'wrong': [], 'why': '', 'in': ''}
            lessons[cur][sec].append(q)
        elif raw.startswith('  ') and q is not None and q['right'] is None:
            q['code'].append(raw[2:])
        elif raw.startswith('= '): q['right'] = raw[2:].strip()
        elif raw.startswith('x '): q['wrong'].append(raw[2:].strip())
        elif raw.startswith('! '): q['why'] = raw[2:].strip()
        elif raw.startswith('in '): q['in'] = raw[3:].strip()
    return lessons

def fence(q):
    out = ['```quiz', '--- kind', q['kind'], '--- question', q['question']]
    if q['code']: out += ['--- code', '\n'.join(q['code']).rstrip()]
    if q['in']: out += ['--- in', q['in']]
    out += ['--- right', q['right'], '--- wrong', *q['wrong']]
    if q['why']: out += ['--- why', q['why']]
    return '\n'.join(out) + '\n```'

def main():
    pick = sys.argv[1] if len(sys.argv) > 1 else ''
    missing = 0; added = 0
    for src in sorted(glob.glob(os.path.join(ROOT, 'tools/quizzes/*.txt'))):
        name = os.path.basename(src)
        if not name.startswith(pick): continue
        course = name.split('_')[0]
        for (slug, kids), secs in parse(src).items():
            path = os.path.join(ROOT, DIRS[course], 'kids' if kids else '', slug + '.md')
            text = open(path).read()
            text = re.sub(r'\n*```quiz\n.*?\n```\n?', '\n', text, flags=re.S)
            parts = re.split(r'(?m)^(?=## )', text)
            for sec, qs in secs.items():
                hit = [i for i, p in enumerate(parts) if p.startswith('## ') and norm(p[3:].split('\n', 1)[0]).startswith(norm(sec))]
                if not hit:
                    print(f'  !! {name} {slug}{" (kids)" if kids else ""}: no section "{sec}"'); missing += 1; continue
                i = hit[0]
                body = parts[i].rstrip('\n')
                parts[i] = body + '\n\n' + '\n\n'.join(fence(q) for q in qs) + '\n\n'
                added += len(qs)
            open(path, 'w').write(''.join(parts).rstrip('\n') + '\n')
    print(f'{added} questions added, {missing} sections not found')

if __name__ == '__main__':
    main()
