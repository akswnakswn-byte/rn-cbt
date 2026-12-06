# RN CBT — 간호사 국가고시 · NCLEX-RN (무료 모바일 웹)

간호사 국가고시(국시)와 NCLEX-RN을 준비하는 사람을 위한 무료 미니 모의고사입니다.
설치·빌드 없이 **순수 HTML + CSS + Vanilla JS**라서 폴더째 GitHub Pages에 올리면 바로 동작합니다.

- 트랙 1: **2027 간호사 국가고시 모의고사** 30문항 — 성인 4 · 모성 4 · 아동 4 · 지역사회 4 · 정신 4 · 간호관리 4 · 기본간호 4 · 보건의약관계법규 2 (한국어 5지선다)
- 트랙 2: **2027 NCLEX-RN NGN 모의고사** 25문항 — 우선순위·ABCDE 3 · 위임·리더십 3 · 약리·해독제 6 · 전해질·ABGA 4 · 응급·감염·안전 6 · 모성·소아 3, **SATA 5문항** 포함

### NCLEX 트랙 언어 원칙
- **발문(stem)과 선택지(choices)는 100% 영어** — 실제 NCLEX-RN 문체(`A nurse is caring for a client who…`, `Select all that apply.`), 영문 임상 용어 · NGN 스타일
- **해설(explanation)과 암기 팁(tip)은 한국어** — 핵심 영문 의학용어를 괄호로 병기해 영어로 풀고 한국어로 바로 이해
- 문제 화면 UI(진행 표시·정답 표시·버튼·SATA 안내)도 NCLEX 트랙에서는 영어로 표시
- 결과 화면의 CTA는 크몽 NCLEX 전자책(한·영 병기 133쪽)으로 연결

모든 문항은 국시원·NCLEX 기출 원문을 복제하지 않고 임상 10년 RN 관점에서 새로 쓴 자체 창작 문제입니다.

### 참고 문헌 및 출제 기준 (첫 소개 페이지 하단)
홈 화면 트랙 카드 아래에 **참고 문헌 및 출제 기준(References)** 섹션이 있습니다.
- NCLEX-RN NGN: NCSBN *NCLEX-RN® Examination Test Plan*(NCSBN Clinical Judgment Measurement Model), Silvestri *Saunders Comprehensive Review for the NCLEX-RN® Examination*, Hinkle & Cheever *Brunner & Suddarth's Textbook of Medical-Surgical Nursing*, Perry et al. *Maternal Child Nursing Care*
- 간호사 국가고시: 국시원 *간호사 국가시험 출제기준*(8개 과목), 표준 교과서, 법제처 현행법령(의료법·응급의료법·감염병예방법 등)

### 그림(도식) 문제 7문항
문제 발문 아래 카드형 그림 박스(`.q-diagram`)로 SVG 도식을 보여 줍니다. 선택지 위에 들어가고, 모바일 폭에 맞춰 `viewBox`로 반응형 렌더링됩니다.
- 간호사 국시 3문항: `rn-01` 12유도 전극 위치, `rn-03` 동정맥루 도식, `rn-26` 체위 비교(앙와위/반좌위/트렌델렌버그)
- NCLEX 4문항: `nclex-07` 뾰족한 T파 심전도, `nclex-13` 맥박 측정 부위, `nclex-24` 태아 심음 지연하강, `nclex-25` 영아 자세 비교

---

## 파일 구조

| 파일 | 역할 |
| --- | --- |
| `index.html` | 화면 뼈대, PWA·검색(SEO)·공유 메타태그 |
| `style.css` | 모바일 퍼스트 UI (최대 480px 중앙 정렬, 화이트+딥네이비+민트, 다크 모드 대응) |
| `app.js` | 홈 → 문제 풀이 → 채점/해설/CTA 화면 전환, 채점, 기록 저장, NCLEX 영어 UI |
| `data.js` | **55문항 전체 데이터** (영역·5지선다/SATA·정답·해설·암기팁·영문 키워드·그림(도식)) |
| `config.js` | **CTA 링크** — 실제 주소는 여기 한 곳만 고치면 됩니다 |
| `manifest.json` | 홈 화면 추가(PWA) 설정 |
| `sw.js` | 오프라인 대비 서비스워커(네트워크 우선 → 실패 시 캐시) |
| `icons/` | 앱 아이콘 192·512·maskable·apple-touch(180) |
| `validate.py` | Playwright 검수 스크립트 (로컬 전용) |
| `README.md` | 이 문서 |

---

## 로컬에서 확인하기

```bash
cd downloads/rn-cbt
python3 -m http.server 8000
# 브라우저에서 http://localhost:8000
```

---

## 결과 화면 CTA 링크 교체

`config.js` 상단 한 곳만 고치면 됩니다.

```js
window.CTA_LINKS = {
  naverPremium: "https://contents.premium.naver.com/ganjopass/ganjonara",
  kmongNclex: "",   // ← 크몽 '약리·Lab·전 과목 핵심 암기표 133쪽' 상품 주소
  kmongRn: "",      // ← 크몽 '간호사 국가고시' 전자책 주소
  pendingMessage: "링크 준비 중이에요. 곧 실제 주소로 연결됩니다.",
  openInNewTab: true
};
```

- `kmongNclex` / `kmongRn`이 빈 문자열이면 버튼을 눌렀을 때 **"준비 중" 안내가 뜨고 아무 데도 이동하지 않습니다.** (지금 상태 — 안전)
- 결과 화면: 국시 트랙 → 133쪽 암기표(kmongNclex) + 네이버 '간호공부', NCLEX 트랙 → 133쪽 암기표(kmongNclex)
- 주소를 바꾼 뒤에는 `sw.js`의 `CACHE = "rn-cbt-v2"` 이름을 올리면 방문자 캐시가 즉시 갱신됩니다.

---

## 문항 추가·수정 방법

`data.js`의 `tracks[].questions` 배열에 객체를 추가합니다.

```js
{
  id: "nclex-26",
  subject: "모성·소아",              // 반드시 tracks[].subjects 안의 값
  topic: "소아 탈수",
  type: "mcq",                      // "mcq"(5지선다) 또는 "sata"(복수정답·6보기)
  keyword: "dehydration · fontanel", // 선택: 화면에 표시되는 영문 키워드
  stem: "A nurse is caring for a 6-month-old infant…",
  choices: ["…", "…", "…", "…", "…"],
  answer: 2,                        // 0부터 시작! 위 배열의 3번째가 정답
  explanation: "한국어 해설 (English term 병기)",
  tip: "한 줄 암기 팁"
}
```

- `type: "sata"`는 6개 보기와 `answer: [0, 2, 4]` 배열을 씁니다. (전부 맞아야 정답 — 실제 NCLEX 방식)
- NCLEX 트랙은 발문·선택지를 영어로, 해설·팁은 한국어로 유지합니다. (`validate.py`가 검사)
- 문항 수를 바꾸면 결과 화면의 100점 환산과 영역별 막대가 자동으로 다시 계산됩니다.

---

## 검수 결과 (2026-12-06)

`validate.py` (헤드리스 Chromium)로 실제 화면을 클릭하며 확인한 결과입니다.

- JS 문법·실행 오류: **0건** (콘솔 에러·페이지 에러 없음)
- 문항 데이터: **55문항**, 정답 인덱스/해설/암기팁/과목명 누락 **0건**, ID 중복 **0건**
- 그림(도식) 문제 **7문항**(국시 3 + NCLEX 4) 모두 `.q-diagram svg` 렌더 확인 — boundingBox 너비·높이 모두 0보다 큼(332×137~223)
- 홈 참고 문헌 섹션 렌더 확인, 추가 후 가로 스크롤 0px
- NCLEX 트랙: 발문·선택지 한글 포함 **0건** (100% 영어), 해설·팁 한국어 **25/25**, SATA 5문항 모두 `Select all that apply.` 포함
- 간호사 국시 30문항 완주 → 100점 → 영역별 막대 8개 → 전체 해설 30개 → CTA 토스트 정상
- NCLEX 25문항(SATA 5문항 포함) 완주 → 100점 → 영역별 막대 6개 → 전체 해설 25개 → 정상
- NGN 영문 키워드 표시 정상, 오답 채점·해설 표시, 시험 중 나가기 다이얼로그 정상
- 결과 localStorage 저장·최고 점수 유지 확인

다시 검수하려면 (Linux에서 Chromium 라이브러리 경로가 필요할 수 있음):

```bash
cd downloads/rn-cbt
LD_LIBRARY_PATH=/workspace/.syslibs/root/usr/lib/x86_64-linux-gnu python3 validate.py
```

---

## 참고

- 개인정보를 수집하지 않습니다. 점수 기록은 방문자 브라우저의 localStorage에만 남습니다.
- 외부 라이브러리·폰트·추적 스크립트를 쓰지 않아 로딩이 빠릅니다.
- 문항·해설은 학습용이며 실제 시험의 문항 수·배점과 다를 수 있습니다. 이 안내는 홈 하단에 표시됩니다.
