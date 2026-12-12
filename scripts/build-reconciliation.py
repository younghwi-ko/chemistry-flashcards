"""Run node scripts/check-visuals.mjs first, then supply Ch21 and Ch22 PDFs.
--private writes an ignored offline reference with original slides.
"""
from pathlib import Path
import argparse
import base64
import json
import re
import pymupdf

args = argparse.ArgumentParser(description=__doc__)
args.add_argument('pdfs', nargs=2)
args.add_argument('--private', action='store_true')
opts = args.parse_args()
visuals = json.loads(Path('tmp/visuals.json').read_text(encoding='utf8'))
cards, direct, items, images = {}, {}, {}, []
for chapter, length, pdf in zip((21, 22), (89, 128), opts.pdfs):
    with pymupdf.open(pdf) as doc:
        assert len(doc) == length and str(chapter) in doc[0].get_text()
        for number, page in enumerate(doc, 1):
            direct[chapter, number] = []
            if opts.private:
                scale = 1550 / page.rect.width
                pix = page.get_pixmap(matrix=pymupdf.Matrix(scale, scale))
                images.append(base64.b64encode(pix.tobytes('jpeg', jpg_quality=88)).decode())
    raw = Path(f'src/data{chapter}.ts').read_text(encoding='utf8').split(chr(96))[1]
    for n, line in enumerate(raw.strip().splitlines(), 1):
        section, pages, priority, question, translation, answer = line.split('|')
        key = f'ch{chapter}-{n:03d}'
        cards[key] = [pages, question, translation, answer, visuals.get(key, '해설')]
        for start, stop in re.findall(r'(\d+)(?:[-–](\d+))?', pages):
            for p in range(int(start), int(stop or start)+1):
                direct[chapter, p].append(key)

def expand(spec):
    if spec == '-':
        return []
    ids = []
    for piece in spec.split(','):
        a, _, b = piece.partition('-')
        assert int(a) <= int(b or a)
        ids.extend(f'ch{chapter}-{n:03d}' for n in range(int(a),int(b or a)+1))
    assert set(ids) <= cards.keys(), spec
    return ids

for line in Path('scripts/lecture-items.txt').read_text(encoding='utf8').splitlines():
    if line.startswith('['):
        chapter = int(line[1:-1])
        continue
    number, topics = line.split(' ',1)
    loc = chapter, int(number)
    assert loc in direct and loc not in items, loc
    items[loc] = []
    for topic in topics.split(';'):
        spec, title = topic.split(' ',1)
        ids = expand(spec)
        assert title and (not direct[loc] or set(ids).intersection(direct[loc])), (loc,title)
        items[loc].append([title,ids])
assert list(items) == list(direct)
assert {key for group in items.values() for _,ids in group for key in ids} == cards.keys()
assert visuals.keys() <= cards.keys()
count = sum(map(len,items.values()))
excluded = sum(not values for values in direct.values())
intro = ['# 일반화학 II 교안 대조표','',
    f'수정 교안 217쪽을 {count}개 항목으로 나누어 카드 {len(cards)}장과 연결했습니다. 그림과 표는 비교하는 내용별로 묶고, 연습문제는 소문항별로 구분했습니다. 학습 목표·도입·빈 화면 {excluded}쪽은 제외 이유를 적었습니다.',
    '', '쪽 번호는 PDF 뷰어 기준입니다. 카드 ID 옆의 별표(★)는 다른 쪽에서 배운 내용을 함께 보면 좋은 경우입니다. 형식은 연결된 카드의 정답 화면 기준입니다. 구조식·도식·비교표는 직접 만든 학습 자료이며, 사진이나 표 전체를 옮기지 않은 경우에는 대표값과 해설로 정리했습니다.',
    '', '[카드별 질문·정답 보기](reconciliation-items.md) · [직접 출처 목록](coverage.md)',
    '', '## 원문과 다르게 읽어야 하는 부분','',
    '|쪽|교안 표현|카드의 설명|','|---|---|---|',
    '|21장 9|Sc⁺ 예상 배치 3d²|[NIST Sc II](https://physics.nist.gov/PhysRefData/Handbook/Tables/scandiumtable6.htm)의 바닥상태는 3d¹4s¹이다. 3d²는 들뜬 배치다.|',
    '|21장 13|환원 전위 제목과 산화 방향 표|표의 반응을 뒤집으면 전위 부호도 바뀐다.|',
    '|21장 40|Cr 착염의 coordination isomerism|안팎의 음이온 교환은 보통 ionization isomerism으로 구별한다.|',
    '|21장 71|Zn²⁺ 착물이 모두 무색|d–d 전이가 없다는 설명이다. 다른 발색 원인은 가능하다.|',
    '|21장 86|산소가 적은 혈액을 파랑으로 표시|[UCSB 해설](https://scienceline.ucsb.edu/getkey.php?key=6854)에 따르면 실제 색은 암적색이다.|',
    '|22장 39|취소선 친 벤젠 명칭|아래의 1-bromo-3-nitrobenzene을 적용했다.|',
    '|22장 42~43|작용기에 이종 원소 필수, 두 몰질량 모두 30|C=C도 작용기다. 메탄올과 에테인은 각각 약 32와 30 g/mol이다.|',
    '|22장 112~114|conformers 표현과 취소한 갈락토스|배치 이성질체를 의미한다. 갈락토스는 114쪽 수정본을 사용했다.|',
    '|22장 117|침에서 설탕 가수분해|사람의 소장 sucrase가 담당한다.|']
detail = ['# 항목별 질문과 해설','','[대조표로 돌아가기](reconciliation.md) · 전부 펼쳐져 있어 브라우저 검색으로 카드 ID나 용어를 찾을 수 있습니다.']
coverage = ['# PDF 직접 출처 목록','','[항목별 대조표](reconciliation.md)에서 관련 카드와 제외 사유를 볼 수 있습니다.']
data = []
for loc, group in items.items():
    ch, p = loc
    if p == 1:
        intro += ['',f'## Ch{ch}_2026.pdf','','|쪽|교안 항목|연결 카드|정답 화면|','|---|---|---|---|']
        coverage += ['',f'## Chapter {ch}','','| PDF 쪽 | 카드 ID |','| --- | --- |']
    coverage.append(f"| {p} | {', '.join(direct[loc]) or '—'} |")
    detail += ['', f'## Ch{ch} p.{p}']
    for title,ids in group:
        refs = ', '.join(k + ('' if k in direct[loc] else '★') for k in ids)
        kinds = ' · '.join(sorted({cards[k][-1] for k in ids}))
        intro.append(f"| {p} | {title} | {refs or '—'} | {kinds or '카드 제외'} |")
        detail += ['',f'### {title}','']
        for k in ids:
            pages,q,ko,answer,kind = cards[k]
            detail += [f'- **{k}** · PDF {pages}쪽 · {kind} · {q}  ',f'  {ko}  ',f'  {answer}']
        if not ids:
            detail.append('별도 학습 문항 없음')
    data.append([ch,p,group])
for name, lines in [('reconciliation',intro),('reconciliation-items',detail),('coverage',coverage)]:
    Path('docs',name+'.md').write_text('\n'.join(lines).replace('  \n','<br>\n')+'\n', encoding='utf8')
print(len(data), 'pages,', count, 'items,', excluded, 'excluded,',len(cards),'cards,',len(visuals),'visuals')
if opts.private:
    template = Path('scripts/local-review.html').read_text(encoding='utf8')
    payload = json.dumps([data,cards,images],ensure_ascii=False).replace('<',r'\u003c')
    Path('output').mkdir(exist_ok=True)
    Path('output/lecture-review.html').write_text(template.replace('/*DATA*/',payload),encoding='utf8')
