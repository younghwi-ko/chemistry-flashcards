from pathlib import Path
import re, subprocess

def rows(text):
    return [row.split('|') for row in text.split('`')[1].strip().splitlines()]

all_questions = set()
coverage = {}
counts = {}
for chapter, last in [('21', 89), ('22', 128)]:
    path = Path(f'src/data{chapter}.ts')
    current = rows(path.read_text(encoding='utf-8'))
    old = rows(subprocess.check_output(['git','show',f'HEAD:src/data{chapter}.ts'], encoding='utf-8'))
    counts[chapter] = len(current)
    assert len(current) >= len(old)
    for i, row in enumerate(current, 1):
        assert len(row) == 6 and all(row), (chapter, i, row)
        assert row[2] in ('높음', '보통', '낮음')
        assert row[3] not in all_questions, ('duplicate question', row[3])
        all_questions.add(row[3])
        if i <= len(old):
            assert row[3] == old[i-1][3], ('existing card ID changed', chapter, i)
        for piece in row[1].split(','):
            match = re.fullmatch(r'\s*(\d+)(?:\s*[-–]\s*(\d+))?\s*', piece)
            assert match, (chapter, i, row[1])
            a = int(match[1]); b = int(match[2] or a)
            assert 1 <= a <= b <= last
            for page in range(a,b+1): coverage.setdefault((chapter,page), []).append(f'ch{chapter}-{i:03d}')
quiz = Path('src/quiz.ts').read_text(encoding='utf-8')
questions = re.findall(r"^\s*\['([^']+)'",quiz,re.M)
assert len(set(questions)) == len(questions)
assert all(q in all_questions for q in questions), [q for q in questions if q not in all_questions]
if __name__ == '__main__':
    print(f'Cards: {counts}, quizzes: {len(questions)}, page links: {len(coverage)}; IDs, source pages and question links verified.')
