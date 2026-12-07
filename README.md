# RN CBT — 간호사 국가고시 · NCLEX-RN (무료 모바일 웹)

간호사 국가고시(국시)와 NCLEX-RN을 준비하는 사람을 위한 무료 모의고사입니다.
설치·빌드 없이 **순수 HTML + CSS + Vanilla JS**라서 폴더째 GitHub Pages에 올리면 바로 동작합니다.

- 트랙 1: **2027 간호사 국가고시 모의고사 — 4회차 120문항** (회차마다 30문항, 한국어 5지선다)
  - 회차마다 8과목 배분: 성인 6 · 모성 4 · 아동 4 · 지역사회 3 · 정신 4 · 간호관리 3 · 기본간호 4 · 보건의약관계법규 2
- 트랙 2: **2027 NCLEX-RN NGN 모의고사 — 4회차 100문항** (회차마다 25문항, 발문·선택지 100% 영어)
  - 회차마다 6개 영역 배분: 우선순위·ABCDE 5 · 위임·리더십 4 · 약리·해독제 4 · 전해질·ABGA 4 · 응급·감염·안전 4 · 모성·소아 4
  - 회차마다 **SATA(Select all that apply, 6보기) 5문항**, NGN 키워드 칩, 그림 도식 3문항

### 회차 구조
홈에서 트랙을 고르면 회차 선택 시트가 열립니다. 각 회차 줄에 **문항 수 · 예상 시간 · 완료 점수 뱃지(`87점 완료` / `미응시`)**가 표시되고, 회차별 최고 점수는 브라우저 localStorage에 남습니다.

- 1회차는 2026년 12월 첫 배포판의 30문항(국시)·25문항(NCLEX)을 그대로 유지합니다. 기존 방문자의 1회차 기록은 예전 키(`rn` / `nclex`)를 그대로 사용하므로 호환됩니다.
- 2~4회차는 새로 쓴 90문항(국시) + 75문항(NCLEX)입니다.

### NCLEX 트랙 언어 원칙
- **발문(stem)과 선택지(choices)는 100% 영어** — 실제 NCLEX-RN 문체(`A nurse is caring for a client who…`, `Select all that apply.`), 영문 임상 용어 · NGN 스타일
- **해설(explanation)과 암기 팁(tip)은 한국어** — 핵심 영문 의학용어를 병기해 영어로 풀고 한국어로 바로 이해
- 문제 화면 UI(진행 표시·정답 표시·버튼·SATA 안내)도 NCLEX 트랙에서는 영어로 표시
- 결과 화면의 CTA는 크몽 NCLEX 전자책(한·영 병기 133쪽)으로 연결

모든 문항은 국시원·NCLEX 기출 원문을 복제하지 않고 임상 10년 RN 관점에서 새로 쓴 자체 창작 문제입니다.

### 참고 문헌 및 출제 기준 (첫 소개 페이지 하단)
홈 화면 트랙 카드 아래에 **참고 문헌 및 출제 기준(References)** 섹션이 있습니다.
- NCLEX-RN NGN: NCSBN *NCLEX-RN® Examination Test Plan*(NCSBN Clinical Judgment Measurement Model), Silvestri *Saunders Comprehensive Review for the NCLEX-RN® Examination*, Hinkle & Cheever *Brunner & Suddarth's Textbook of Medical-Surgical Nursing*, Perry et al. *Maternal Child Nursing Care*
- 간호사 국가고시: 국시원 *간호사 국가시험 출제기준*(8개 과목), 표준 교과서, 법제처 현행법령(의료법·응급의료법·감염병예방법 등)

### 그림(도식) 문제 25문항
문제 발문 아래 카드형 그림 박스(`.q-diagram`)로 SVG 도식을 보여 줍니다. 선택지 위에 들어가고, 모바일 폭에 맞춰 `viewBox`로 반응형 렌더링됩니다. 결과 화면의 해설에도 같은 그림이 다시 나옵니다.

- 간호사 국시 12문항: 12유도 심전도(ST 상승·서맥), 반좌위/측위/골격견인 체위, 동맥혈가스·혈액검사 표, 무자극검사(NST), 인슐린 주사기, 벤츄리 마스크, 화상 9의 법칙 등
- NCLEX 13문항: 고칼륨혈증 심전도, 늦은/변동성 태아심음 하강, 동맥혈가스 표, 흉관 3병 배액 장치, 화상 9의 법칙 등

---

## 파일 구조

| 파일 | 역할 |
| --- | --- |
| `index.html` | 화면 뼈대, PWA·검색(SEO)·공유 메타태그 |
| `style.css` | 모바일 퍼스트 UI (최대 480px 중앙 정렬, 화이트+딥네이비+민트, 다크 모드 대응) |
| `app.js` | 홈 → 회차 선택 → 문제 풀이 → 채점/해설/CTA 화면 전환, 채점, 회차별 기록 저장, NCLEX 영어 UI |
| `data.js` | **220문항 전체 데이터** (트랙 → 회차 → 문항, 영역·5지선다/SATA·정답·해설·암기팁·영문 키워드·그림) |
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
- 주소를 바꾼 뒤에는 `sw.js`의 `CACHE = "rn-cbt-v3"` 이름을 올리면 방문자 캐시가 즉시 갱신됩니다.

---

## 문항 추가·수정 방법

`data.js`는 `tracks[].rounds[].questions` 구조입니다. 문항 객체를 해당 회차 배열에 추가합니다.

```js
{
  id: "nclex-r2-26",                 // 전체 220문항에서 유일해야 함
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
- `rounds[]`에 회차를 추가하면 홈·회차 시트·기록 뱃지가 자동으로 따라갑니다. `storeKey`를 지정하지 않으면 회차 id로 기록이 저장됩니다.
- 문항 수를 바꾸면 결과 화면의 100점 환산과 영역별 막대가 자동으로 다시 계산됩니다.

---

## 검수 결과 (2026-12-06, 8회차 220문항)

`validate.py` (헤드리스 Chromium, 390×844)로 실제 화면을 클릭하며 확인한 결과입니다.

- JS 문법·실행 오류: **0건** (콘솔 에러·페이지 에러 없음)
- 문항 데이터: **220문항**(국시 120 + NCLEX 100), 정답 인덱스/해설/암기팁/과목명 누락 **0건**, ID 중복 **0건**
- 회차 구조: 2트랙 × 4회차, 회차 라벨(1~4회차)과 문항 수(30/25) 일치
- 그림(도식) 문제 **25문항**(국시 12 + NCLEX 13) 모두 `.q-diagram svg` 렌더 확인, 해설 화면에서도 동일하게 렌더
- NCLEX 트랙: 발문·선택지 한글 포함 **0건** (100% 영어), 해설·팁 한국어 **100/100**, 회차마다 SATA 5문항 모두 `Select all that apply.` 포함
- 8개 회차 모두 완주 → 100점 → 영역별 막대(국시 8개·NCLEX 6개) → 전체 해설(30/25개) → CTA 토스트 정상
- 회차 선택 시트: 4회차 목록·미응시 뱃지 → 완주 후 `100점 완료` 뱃지로 갱신, 1회차 기록은 기존 키(`rn`/`nclex`)로 저장
- 즉시 해설 끄기 → 자동으로 다음 문항, 오답 채점·해설, 시험 중 나가기 다이얼로그 정상
- 390px 폭에서 가로 스크롤 0px (홈·그림 문제 화면)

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

---

## 정적 학습 페이지 (/study) — 2026-12-07 추가

검색엔진·애드센스 심사를 위해, 앱 없이도 읽히는 **문제·정답·해설 HTML 페이지**를 추가했습니다.
문항은 `data.js`와 100% 동일하며, 문항을 고치면 아래 스크립트로 다시 생성하세요.

| 경로 | 내용 |
| --- | --- |
| `study/index.html` | 학습자료 목록(회차별 문제·해설 안내) |
| `study/rn-1.html` ~ `rn-4.html` | 간호사 국가고시 1~4회차 각 30문항 문제·정답·해설 |
| `study/nclex-1.html` ~ `nclex-4.html` | NCLEX-RN NGN 1~4회차 각 25문항(영문 지문) 문제·정답·해설 |
| `about.html` | 사이트 소개·만든 사람·문항 편집 기준·문의 |
| `privacy.html` | 개인정보처리방침(AdSense·쿠키·localStorage) |
| `robots.txt` / `sitemap.xml` | 크롤러 안내 (sitemap에 위 URL 전체 포함) |
| `doc.css` | 위 문서 페이지 공통 스타일 (`tools/doc.css`가 원본) |

### 다시 생성하기

```bash
cd downloads/rn-cbt
python3 tools/build_study.py          # study/*.html, about, privacy, robots, sitemap, doc.css 재생성
python3 tools/validate_study.py       # 레이아웃·링크·앵커·모바일 넘침·콘솔 오류 검수 (playwright)
python3 validate.py                   # 기존 CBT 앱 회귀 검수(8세트 완주 등)
```

- SATA(복수 정답) 문항은 정답 보기를 모두 초록색으로 표시하고 `정답 ①, ②, ③`처럼 나열합니다.
- `index.html`에는 자바스크립트 실행 전 크롤러가 읽는 정적 안내 블록(`.seo-intro`)이 들어 있습니다.
- `sw.js` 캐시 버전을 `v4`로 올리고 `about.html`·`privacy.html`·`study/index.html`을 프리캐시에 넣었습니다.
