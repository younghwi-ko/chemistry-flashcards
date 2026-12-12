"""Create a page inventory, not a substitute for human item-by-item verification.

Usage: python scripts/build-reconciliation.py <Ch21.pdf> <Ch22.pdf>
Requires PyMuPDF only when regenerating this document. The site does not.
"""
from pathlib import Path
import re
import sys

import pymupdf

if len(sys.argv) != 3:
    raise SystemExit('Usage: python scripts/build-reconciliation.py <Ch21.pdf> <Ch22.pdf>')

def cards(ch):
    text = Path(f'src/data{ch}.ts').read_text(encoding='utf-8').split('`')[1]
    return [line.split('|') for line in text.strip().splitlines()]

def page_matches(rows, page):
    result = []
    for i, row in enumerate(rows, 1):
        for part in row[1].split(','):
            match = re.fullmatch(r'\s*(\d+)(?:\s*[-–]\s*(\d+))?\s*', part)
            if match and int(match[1]) <= page <= int(match[2] or match[1]):
                result.append(i)
                break
    return result

def preview(page):
    lines = [' '.join(line.split()) for line in page.get_text().splitlines()]
    lines = [s for s in lines if len(s) > 8 and not re.fullmatch(r'\d+(?:\.\d+)?', s)
             and not re.match(r'^https?://', s)]
    if not lines:
        return '이미지·도표: 시각적 항목 대조 필요'
    # Short topic cues only; they cannot capture labels in diagrams or formulas.
    return (' / '.join(lines[:2]))[:125].replace('|', '/').replace('<', '&lt;').replace('>', '&gt;')

reviewed = {
    ('21', 9): 'Ti³⁺, Mn²⁺와 Sc⁺의 전자 배치 및 4s 전자의 우선 제거를 카드와 대조.',
    ('21', 36): '네 명명 예제를 확인. NO₂의 배위 원자가 지정되지 않아 관련 카드에 N-결합 조건을 명시.',
    ('21', 37): '이름에서 화학식을 만드는 두 예제의 전하 균형과 카드 답을 대조.',
    ('21', 38): '세 명명 문제의 착이온 전하와 반대 이온 수를 카드와 대조.',
    ('21', 47): '기하 이성질체 cis/trans와 cis의 광학 이성질체 여부를 관련 카드와 대조.',
    ('21', 48): '네 이성질체 분류 선택지와 구조 이성질체 두 종류를 확인해 원문 전체 선택지 카드를 추가.',
    ('21', 56): '두 Mn³⁺ 착물의 d⁴ 배치와 high/low spin 홀전자 수 4와 2를 대조.',
    ('21', 57): 'Fe³⁺ d⁵와 강한 장 CN⁻에 대한 low-spin 오비탈 및 홀전자 1개를 대조.',
    ('21', 59): 'Cr²⁺ d⁴와 강한 장 CN⁻에 대한 low-spin 오비탈 및 홀전자 2개를 대조.',
    ('21', 63): '선택지 중 d⁰·d¹⁰인 Zn²⁺, Cu⁺, Ti⁴⁺, Ag⁺와 d–d 전이의 한계를 대조.',
    ('21', 66): '사면체 Co²⁺ d⁷ 배치 e⁴t₂³, 홀전자 3개와 오비탈 도표를 대조.',
    ('21', 70): '네 착이온 선택지의 산화수·d 전자수 및 홀전자 수를 대조해 원문 전체 선택지 카드를 추가.',
    ('21', 71): 'Zn²⁺의 d¹⁰ 전자 배치와 d–d 전이가 없는 이유, 다른 발색 원인 예외를 대조.',
    ('21', 72): '팔면체 Ni²⁺의 홀전자 2개와 중성 L을 가진 Fe²⁺의 d⁶을 대조.',
    ('21', 73): '약한 장 Co³⁺ d⁶의 홀전자 4개와 팔면체 Ni²⁺ d⁸의 상자성을 대조.',
    ('21', 74): 'V²⁺ d³에는 high/low 구분이 없고 Cr²⁺ d⁴는 홀전자 차이가 2개임을 대조.',
    ('22', 17): 'C₆H₁₄ 구조 이성질체 다섯 개의 명칭과 구조 그림을 카드와 대조.',
    ('22', 18): '두 명명 예제의 축약식과 골격 구조를 대조하고 구조 그림을 추가.',
    ('22', 19): '주사슬이 heptane인 C₈H₁₈의 2-, 3-, 4-methylheptane을 대조.',
    ('22', 20): '두 고리 알케인의 치환 위치, 명칭과 그림을 관련 카드와 대조.',
    ('22', 21): '원문의 잘못된 명칭에 대한 가장 긴 사슬과 2,3,4-trimethylhexane을 대조.',
    ('22', 22): '유효한 명칭 선택과 최저 끓는점 methane의 두 문제를 카드와 대조.',
    ('22', 27): '두 알켄·알카인 명명 예제의 사슬, 번호와 관련 카드의 답을 대조.',
    ('22', 28): '두 알켄의 주사슬 및 이중결합·치환기 번호를 카드와 대조.',
    ('22', 29): '세 가지 C₂H₂Br₂ 이성질체의 연결·기하 이성질 관계를 대조하고 구조 그림을 추가.',
    ('22', 41): 'tetramethylbenzene 세 패턴을 남은 두 수소의 상대 위치로 구별하는 답을 대조.',
    ('22', 49): '세 알코올의 명칭과 OH가 붙은 탄소의 1차·2차·3차 분류를 대조.',
    ('22', 61): 'tertiary amine 및 alkene 판별과 이중결합의 cis/trans 가능 조건을 대조.',
    ('22', 62): 'sp² 탄소가 없는 alcohol 예와 C=O를 포함하는 작용기 선택지를 대조.',
    ('22', 63): '2차 알코올의 ketone 산화와 1차 알코올의 aldehyde/acid 생성 조건을 대조.',
    ('22', 64): '다섯 선택지를 포함하는 키랄성 문제 카드를 추가.',
    ('22', 65): 'methanol과 ethane의 끓는점 차이를 분자 간 수소 결합으로 설명하는 답을 대조.',
    ('22', 109): '세 아미노산의 여섯 서열 카드와 20종의 중복 조건을 확인.',
    ('22', 115): '교안의 열린 사슬 aldopentose 예에서 키랄 탄소 C2, C3, C4를 대조.',
}

out = ['# 교안과 학습 카드 대조표', '',
       '원본: Ch21_2026.pdf, Ch22_2026.pdf. 쪽수는 PDF 뷰어 기준입니다. 원본 PDF는 저장소에 포함하지 않습니다.', '',
       '**판독 방법:** 아래 페이지 목록은 교안에서 추출한 주제 단서와 카드의 출처를 기계적으로 연결한 작업 목록입니다. '
       '출처 연결만으로 페이지의 모든 그림·표·예제·문항이 구현됐거나 정답이 검증됐다는 뜻은 아닙니다. '
       '세부 대조가 완료된 항목만 별도 표에 명시합니다. 그 외에는 항목별 추가 대조가 필요합니다.', '',
       '그림에만 있는 구조식이나 숫자는 텍스트에서 누락될 수 있으므로 원본 페이지를 직접 확인해야 합니다. [페이지별 카드 질문 상세 목록](reconciliation-items.md)도 볼 수 있습니다.', '',
       '## 개별 대조한 연습문제', '', '| 교안 쪽 | 대조 결과 | 해당 쪽 출처 카드 ID |', '| --- | --- | --- |']

all_rows = {ch: cards(ch) for ch in ('21','22')}
for (ch, page), note in reviewed.items():
    ids = ', '.join(f'ch{ch}-{n:03}' for n in page_matches(all_rows[ch], page)) or '—'
    out.append(f'| Ch{ch} p.{page} | {note} | {ids} |')

details = ['# 교안 페이지별 카드 질문 상세 목록', '',
           '이 목록은 카드의 출처를 기준으로 자동 생성했습니다. 질문이 표시된 것만으로 해당 그림·표·예제의 충실도나 정답 검증이 완료된 것은 아닙니다.', '',
           '[대조표의 개별 대조 결과와 남은 작업](reconciliation.md)을 함께 확인하세요.']
for ch, filename, expected in [('21',sys.argv[1],89),('22',sys.argv[2],128)]:
    doc = pymupdf.open(filename)
    assert len(doc) == expected, (ch, len(doc))
    out += ['', f'## Chapter {ch}: 페이지별 대조 작업 목록', '',
            '| PDF 쪽 | 원문 주제 단서 | 직접 출처로 지정된 카드 ID | 세부 항목 상태 |',
            '| --- | --- | --- | --- |']
    for i, page in enumerate(doc, 1):
        matches = page_matches(all_rows[ch], i)
        ids = ', '.join(f'ch{ch}-{n:03}' for n in matches) or '—'
        state = '일부 문항 대조 (위 표)' if (ch,i) in reviewed else '그림·표·예제별 대조 필요'
        out.append(f'| {i} | {preview(page)} | {ids} | {state} |')
        details += ['', f'## Ch{ch} p.{i}', '', f'원문 주제 단서: {preview(page)}', '']
        if matches:
            details += [f'- ch{ch}-{n:03}: {all_rows[ch][n-1][3]}' for n in matches]
        else:
            details.append('- 이 페이지를 직접 출처로 지정한 카드 없음. 표지·반복 자료 여부를 확인해야 합니다.')

Path('docs/reconciliation.md').write_text('\n'.join(out)+'\n', encoding='utf-8')
Path('docs/reconciliation-items.md').write_text('\n'.join(details)+'\n', encoding='utf-8')
print(f'Wrote docs/reconciliation.md: 217 pages, {len(reviewed)} individually reviewed exercise pages')
