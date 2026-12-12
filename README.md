# 일반화학 플래시카드

React, TypeScript, Vite 기반 정적 학습 화면입니다. 제공된 Ch21_2026.pdf와 Ch22_2026.pdf의 전체 217페이지를 검토해 452개 카드를 작성하고 핵심 그림과 연습문제를 추가했습니다. 페이지는 PDF 뷰어에서 세는 실제 페이지 번호입니다. 수정 교안 두 파일을 기준으로 합니다. 별도 과제 해설은 제공되지 않았습니다. 사진과 세부 수치는 원문을 참고하고, 공개 카드에는 학습용 구조식·비교표와 요약 해설을 수록했습니다. 강의 PDF 원본은 저장소에 포함하지 않습니다.

## 실행 및 빌드

Node.js 설치 후 `npm install`, `npm run dev`로 실행합니다. `npm run build` 결과물인 `dist`를 정적 호스팅에 배포할 수 있습니다. `npm run preview`는 빌드 결과를 로컬에서 확인합니다.

GitHub Pages는 저장소 Settings → Pages → Build and deployment → Source에서 GitHub Actions를 선택합니다. `main` 브랜치에 변경을 푸시하면 `.github/workflows/deploy.yml`이 설치, 빌드, 배포를 수행합니다.

## 카드 데이터

`src/data21.ts`, `src/data22.ts`에서 카드를 관리합니다. 각 행은 세부 절, PDF 페이지, 중요도, 영어 질문, 한국어 번역, 답을 `|`로 구분합니다. 수식은 `$...$` 사이에 KaTeX 문법을 입력합니다. 기록 ID는 각 파일의 행 순서에서 만들어지므로 기존 행을 이동하거나 삭제하지 말고 새 카드를 끝에 추가하세요.

## 학습 기록

기록은 브라우저의 localStorage에 저장되며 브라우저 또는 기기 간 자동 동기화되지 않습니다. JSON 내보내기와 가져오기를 이용해 백업하거나 이동할 수 있습니다. 가져오기는 기존 기록을 교체하므로 먼저 내보내기로 백업하세요.

객관식 퀴즈에는 직접 검토한 63개 문항이 있으며, 선택한 범위에 해당하는 문항 중 최대 10개를 출제합니다. 정답을 선택하면 해설이 표시되고, 완료 후 틀린 문제만 다시 풀 수 있습니다. 퀴즈 결과는 현재 회차에만 표시되며 카드 암기 상태를 자동으로 바꾸지 않습니다.

일부 카드의 정답과 퀴즈 해설에는 교안을 참고해 직접 그린 SVG 구조식이나 d 오비탈 도표가 표시됩니다. 도식은 `src/Visual.tsx`와 `src/ExtraVisual.tsx`에서 관련 카드 질문에 연결하며, 그림마다 설명과 원본 PDF 페이지가 함께 표시됩니다. 아미노산 21종의 중성형 골격은 RDKit으로 생성했으며 입체화학은 생략했습니다. 모든 카드와 모든 교안 그림을 재현한 것은 아닙니다. 구조식 생성 코드는 `scripts/generate-amino.py`, `scripts/generate-isomers.py`, `scripts/generate-lecture-structures.py`이고 재생성할 때만 Python용 RDKit이 필요합니다.

[교안 대조표](docs/reconciliation.md)는 항목별로 카드와 표시 형식을 연결합니다. [질문과 해설](docs/reconciliation-items.md)에서 내용을 찾아보고 [직접 출처 목록](docs/coverage.md)에서 인용 쪽을 확인하세요.

대조표를 갱신하려면 `scripts/lecture-items.txt`에 쪽별 카드 번호와 주제를 기록합니다. 같은 쪽의 항목은 세미콜론으로 구분합니다. 아래 명령은 저장소 루트에서 실행하며 마지막 단계에는 PyMuPDF와 원본 두 파일이 필요합니다.

```sh
python scripts/check-content.py
node scripts/check-visuals.mjs
python scripts/build-reconciliation.py Ch21_2026.pdf Ch22_2026.pdf
```

마지막 명령에 `--private`를 더하면 원본과 카드 답을 함께 검색하는 `output/lecture-review.html`이 생성됩니다. 교안이 내장된 개인용 파일이며 Git과 사이트 빌드에서 제외됩니다.

키보드 단축키: 좌우 방향키로 이동, 스페이스바로 정답 표시, 1·2·3으로 모름·헷갈림·암기 완료를 선택합니다.
