#!/usr/bin/env python3
"""rn-cbt 검수 스크립트 (8회차 220문항)
- data.js 문항 데이터 무결성(회차별 문항 수, 과목 배분, 보기 수, 정답 인덱스, 해설, 팁, ID 중복)
- NCLEX 100문항 발문·선택지 영어 전용(한글 0건), SATA 4~5문항, 그림 3문항 이상
- 실제 화면에서 8개 회차 모두 완주 → 채점 → 영역별 막대 → 전체 해설 → 회차 점수 뱃지
- 콘솔 에러·페이지 에러 0건, 390×844 가로 스크롤 없음
실행: python3 validate.py   (playwright 필요)
"""
import http.server
import json
import os
import re
import socketserver
import sys
import threading

from playwright.sync_api import sync_playwright

ROOT = os.path.dirname(os.path.abspath(__file__))
PORT = 8013
EXPECT = {"rn": 30, "nclex": 25}
ROUNDS = 4
TOTAL_EXPECT = 220

errors = []


def check(cond, msg):
    print(("  OK   " if cond else "  FAIL ") + msg)
    if not cond:
        errors.append(msg)


def serve():
    handler = lambda *a, **kw: http.server.SimpleHTTPRequestHandler(*a, directory=ROOT, **kw)
    socketserver.TCPServer.allow_reuse_address = True
    httpd = socketserver.TCPServer(("127.0.0.1", PORT), handler)
    threading.Thread(target=httpd.serve_forever, daemon=True).start()
    return httpd


def main():
    httpd = serve()
    with sync_playwright() as p:
        browser = p.chromium.launch()
        page = browser.new_page(viewport={"width": 390, "height": 844})
        console_errors, page_errors = [], []
        page.on("console", lambda m: console_errors.append(m.text) if m.type == "error" else None)
        page.on("pageerror", lambda e: page_errors.append(str(e)))

        page.goto(f"http://127.0.0.1:{PORT}/index.html", wait_until="load")
        page.wait_for_selector(".track-card")
        page.wait_for_timeout(300)

        # ---------- 데이터 무결성 ----------
        data = page.evaluate(
            """() => {
              const D = window.QUIZ_DATA;
              return {
                version: D.version,
                tracks: D.tracks.map(t => ({
                  id: t.id, name: t.name, subjects: t.subjects,
                  rounds: t.rounds.map(r => ({
                    id: r.id, label: r.label, storeKey: r.storeKey || r.id,
                    questions: r.questions.map(q => ({
                      id: q.id, subject: q.subject, type: q.type,
                      nChoices: q.choices.length,
                      answer: q.answer,
                      explanation: q.explanation || "",
                      tip: q.tip || "",
                      stem: q.stem || "",
                      keyword: q.keyword || "",
                      choices: q.choices,
                      hasDiagram: !!q.diagram,
                      diagramHasSvg: !!q.diagram && q.diagram.indexOf("<svg") > -1
                    }))
                  }))
                }))
              };
            }"""
        )
        print("\n[1] 데이터 무결성")
        check(len(data["tracks"]) == 2, f"트랙 2개 (실제 {len(data['tracks'])})")
        all_ids, grand = [], 0
        for t in data["tracks"]:
            tid = t["id"]
            check(len(t["rounds"]) == ROUNDS, f"{tid}: 회차 {len(t['rounds'])}개 (기대 {ROUNDS})")
            check([r["label"] for r in t["rounds"]] == ["1회차", "2회차", "3회차", "4회차"],
                  f"{tid}: 회차 라벨 {[r['label'] for r in t['rounds']]}")
            for r in t["rounds"]:
                qs = r["questions"]
                grand += len(qs)
                check(len(qs) == EXPECT[tid], f"{r['id']}: {len(qs)}문항 (기대 {EXPECT[tid]})")
                bad, ids = [], []
                for q in qs:
                    ids.append(q["id"])
                    all_ids.append(q["id"])
                    want = 6 if q["type"] == "sata" else 5
                    if q["nChoices"] != want:
                        bad.append(q["id"] + ":보기수")
                    if q["subject"] not in t["subjects"]:
                        bad.append(q["id"] + ":과목")
                    if not q["explanation"].strip():
                        bad.append(q["id"] + ":해설")
                    if not q["tip"].strip():
                        bad.append(q["id"] + ":팁")
                    if q["type"] == "mcq":
                        if not isinstance(q["answer"], int) or not (0 <= q["answer"] < 5):
                            bad.append(q["id"] + ":정답")
                    elif q["type"] == "sata":
                        if not isinstance(q["answer"], list) or not q["answer"]:
                            bad.append(q["id"] + ":정답배열")
                    else:
                        bad.append(q["id"] + ":타입")
                check(not bad, f"{r['id']}: 문항 필드 이상 {bad[:6] if bad else '없음'}")
                check(len(ids) == len(set(ids)), f"{r['id']}: 회차 내 ID 중복 없음")
                used = {q["subject"] for q in qs}
                check(used == set(t["subjects"]), f"{r['id']}: 모든 영역에 문항 배분")
                counts = {s: sum(1 for q in qs if q["subject"] == s) for s in t["subjects"]}
                print(f"       {r['id']} 영역 분포: {counts}")
                # 그림 문항
                minimum = 2 if tid == "rn" else 3
                if r["id"].endswith("-r1"):
                    minimum = 2 if tid == "rn" else 3
                dia = [q["id"] for q in qs if q["hasDiagram"]]
                bad_svg = [q["id"] for q in qs if q["hasDiagram"] and not q["diagramHasSvg"]]
                check(len(dia) >= minimum, f"{r['id']}: 그림 문제 {len(dia)}문항 (최소 {minimum})")
                check(not bad_svg, f"{r['id']}: 그림 문항에 SVG 마크업 포함")
        check(grand == TOTAL_EXPECT, f"총 {grand}문항 (기대 {TOTAL_EXPECT})")
        check(len(all_ids) == len(set(all_ids)), "전체 220문항 ID 중복 없음")

        # ---------- NCLEX 영어 전용 ----------
        hangul = re.compile("[\uac00-\ud7a3]")
        nc = next(t for t in data["tracks"] if t["id"] == "nclex")
        nc_qs = [q for r in nc["rounds"] for q in r["questions"]]
        ko_stem = [q["id"] for q in nc_qs if hangul.search(q["stem"])]
        ko_choice = [q["id"] for q in nc_qs if any(hangul.search(c) for c in q["choices"])]
        no_ko_exp = [q["id"] for q in nc_qs if not hangul.search(q["explanation"]) or not hangul.search(q["tip"])]
        check(not ko_stem, f"NCLEX 100문항 발문 100% 영어 (한글 {ko_stem[:5]})")
        check(not ko_choice, f"NCLEX 100문항 선택지 100% 영어 (한글 {ko_choice[:5]})")
        check(not no_ko_exp, f"NCLEX 해설·팁은 한국어 포함 ({no_ko_exp[:5]})")
        sata_stems = [q["id"] for q in nc_qs if q["type"] == "sata" and "Select all that apply" not in q["stem"]]
        check(not sata_stems, f"SATA 발문에 'Select all that apply.' 포함 ({sata_stems[:5]})")
        for r in nc["rounds"]:
            sata = sum(1 for q in r["questions"] if q["type"] == "sata")
            check(4 <= sata <= 5, f"{r['id']}: SATA {sata}문항 (4~5)")
            key = [q["id"] for q in r["questions"] if not q["keyword"].strip()]
            check(not key, f"{r['id']}: NGN 키워드 칩 전 문항 ({key[:3]})")
        rn = next(t for t in data["tracks"] if t["id"] == "rn")
        rn_en = [q["id"] for q in (q for r in rn["rounds"] for q in r["questions"]) if not hangul.search(q["stem"])]
        check(not rn_en, f"간호사 국시 120문항은 한국어 유지 ({rn_en[:5]})")
        print(f"       버전 {data['version']}")

        # ---------- 홈 화면 ----------
        print("\n[2] 홈 화면")
        body = page.inner_text("body")
        check(page.locator(".track-card").count() == 2, "트랙 카드 2개")
        check("국시도 NCLEX도" in body, "히어로 문구 '국시도 NCLEX도 실전으로 답한다'")
        check("120제" in body and "100제" in body, "히어로 서브에 120제·100제 표기")
        check("4회차" in page.inner_text(".track-list"), "트랙 카드에 4회차 표기")
        check("요양보호사" not in body and "간호조무사" not in body, "RN·NCLEX 전용 문구 유지")
        refs = page.locator("section.refs")
        check(refs.count() == 1, "홈에 참고 문헌 섹션 1개")
        refs_text = page.inner_text("section.refs") if refs.count() else ""
        for needle in ("참고 문헌", "NCSBN", "Silvestri", "Brunner", "Maternal Child Nursing Care", "국시원", "출제기준", "법제처"):
            check(needle in refs_text, f"참고 문헌에 '{needle}' 표시")
        overflow = page.evaluate("() => document.documentElement.scrollWidth - document.documentElement.clientWidth")
        check(overflow <= 1, f"홈 가로 스크롤 없음 (넘침 {overflow}px)")

        # ---------- 회차 선택 시트 ----------
        print("\n[3] 회차 선택 시트")
        page.evaluate("localStorage.clear()")
        page.evaluate("window.scrollTo(0,0)")
        page.reload(wait_until="load")
        page.click('[data-action="open-start"][data-track="rn"]')
        page.wait_for_selector(".sheet")
        page.wait_for_timeout(300)
        check(page.locator(".round-row").count() == 4, "국시 회차 행 4개")
        stats = page.locator(".sheet-stats b").all_inner_texts()
        check(stats[:2] == ["4", "120"], f"국시 시트에 4회차·120문항 표시 {stats}")
        check(page.locator(".round-badge.todo").count() == 4, "첫 방문: 4회차 모두 '미응시' 뱃지")
        sheet_text = page.inner_text(".sheet")
        check("1회차" in sheet_text and "4회차" in sheet_text, "1~4회차 목록 표시")
        page.click(".sheet-close")
        page.wait_for_timeout(150)

        # ---------- 8개 회차 완주 ----------
        for tid in ("rn", "nclex"):
            t = next(x for x in data["tracks"] if x["id"] == tid)
            for r in t["rounds"]:
                n = EXPECT[tid]
                rid = r["id"]
                print(f"\n[4] {rid} 완주")
                page.goto(f"http://127.0.0.1:{PORT}/index.html", wait_until="load")
                page.click(f'[data-action="open-start"][data-track="{tid}"]')
                page.wait_for_selector(".sheet")
                page.wait_for_timeout(250)
                page.click(f'[data-action="begin"][data-round="{rid}"]')
                page.wait_for_selector(".exam")
                check(r["label"] in page.inner_text(".progress-label"), f"{rid}: 진행 표시에 회차 라벨")
                rendered_diagrams = 0
                for i, q in enumerate(r["questions"]):
                    if q["hasDiagram"]:
                        svg = page.locator(".q-diagram svg")
                        if svg.count() != 1:
                            check(False, f"{rid} {q['id']}: 그림 1개 렌더 기대 (실제 {svg.count()})")
                        else:
                            box = svg.first.bounding_box()
                            ok = bool(box) and box["width"] > 0 and box["height"] > 0
                            check(ok, f"{rid} {q['id']}: 그림 렌더 {'%.0fx%.0f' % (box['width'], box['height']) if box else 'none'}")
                            if ok:
                                rendered_diagrams += 1
                        ov = page.evaluate("() => document.documentElement.scrollWidth - document.documentElement.clientWidth")
                        check(ov <= 1, f"{rid} {q['id']}: 그림 화면 가로 스크롤 없음 ({ov}px)")
                    ans = q["answer"]
                    idxs = ans if isinstance(ans, list) else [ans]
                    for k in idxs:
                        page.click(f'button.choice[data-i="{k}"]')
                    if isinstance(ans, list):
                        page.click('[data-action="submit-sata"]')
                    page.wait_for_selector(".explain", timeout=5000)
                    label = page.inner_text(".explain-head")
                    if not label.startswith(("정답", "Correct")):
                        check(False, f"{rid} {q['id']}: 정답 처리 실패 ({label})")
                    page.click('[data-action="next"]')
                    page.wait_for_timeout(30)
                page.wait_for_selector(".result", timeout=10000)
                score = page.inner_text(".score-ring b")
                check(score == "100", f"{rid}: 만점 경로 {score}점")
                line = page.inner_text(".score-line")
                check(f"{n}문항 중 {n}문항 정답" in line, f"{rid}: 채점 문구 '{line}'")
                check(r["label"] in page.inner_text(".result-head"), f"{rid}: 결과에 회차 라벨")
                bars = page.locator(".bar-row").count()
                check(bars == len(t["subjects"]), f"{rid}: 영역별 막대 {bars}개")
                check(page.locator(".weak-note.ok").count() == 1, f"{rid}: '약점 없음' 표시")
                page.click('[data-action="review"][data-mode="all"]')
                page.wait_for_timeout(120)
                rv = page.locator("details.rv").count()
                check(rv == n, f"{rid}: 전체 해설 {rv}개")
                empties = page.evaluate(
                    "() => [...document.querySelectorAll('details.rv .rv-exp')].filter(e => !e.textContent.trim()).length"
                )
                check(empties == 0, f"{rid}: 빈 해설 0건")
                diagram_in_review = page.locator("details.rv .q-diagram svg").count()
                check(diagram_in_review == rendered_diagrams, f"{rid}: 해설에도 그림 {diagram_in_review}개")
                check(page.locator(".cta-card").count() == 1, f"{rid}: 결과 CTA 카드 1개")
                page.click('[data-cta="kmong-nclex"]')
                page.wait_for_timeout(200)
                toast = page.inner_text("#toast")
                check("준비 중" in toast, f"{rid}: 빈 링크 CTA → 토스트 '{toast}'")
                store = page.evaluate("() => JSON.parse(localStorage.getItem('nursingCBT.v1') || '{}')")
                keys = store.get("results", {})
                want_key = r["storeKey"]
                check(bool(keys.get(want_key)), f"{rid}: 결과 localStorage 저장 키 '{want_key}'")
                # 회차 뱃지 확인
                page.click('[data-action="home"]')
                page.wait_for_selector(".home")
                page.click(f'[data-action="open-start"][data-track="{tid}"]')
                page.wait_for_selector(".sheet")
                page.wait_for_timeout(250)
                row = page.locator(f'[data-action="begin"][data-round="{rid}"]')
                row_text = row.inner_text()
                check("100점 완료" in row_text, f"{rid}: 회차 뱃지 '{row_text.splitlines()[-1]}'")
                page.click(".sheet-close")
                page.wait_for_timeout(100)

        # ---------- 1회차 기록 호환 ----------
        print("\n[5] 기존 기록 호환")
        store = page.evaluate("() => JSON.parse(localStorage.getItem('nursingCBT.v1') || '{}')")
        check("rn" in store.get("results", {}) and "nclex" in store.get("results", {}),
              "1회차 기록은 기존 키(rn/nclex)로 저장")

        # ---------- 해설 끄기 경로 ----------
        print("\n[6] 즉시 해설 끄기")
        page.goto(f"http://127.0.0.1:{PORT}/index.html", wait_until="load")
        page.click('[data-action="open-start"][data-track="rn"]')
        page.wait_for_selector(".sheet")
        page.click(".switch-row")
        page.click('[data-action="begin"][data-round="rn-r2"]')
        page.wait_for_selector(".exam")
        page.click('button.choice[data-i="0"]')
        page.wait_for_timeout(500)
        check(page.inner_text(".progress-label").find("2 / 30") > -1, "해설 끄면 자동으로 다음 문항")
        # 되돌리기
        page.click('[data-action="ask-exit"]')
        page.wait_for_selector(".dialog")
        page.click('[data-action="cancel-exit"]')
        page.click('[data-action="ask-exit"]')
        page.click('[data-action="confirm-exit"]')
        page.wait_for_selector(".home")
        page.click('[data-action="open-start"][data-track="rn"]')
        page.wait_for_selector(".sheet")
        page.click(".switch-row")
        page.click(".sheet-close")

        # ---------- 오답 채점 경로 ----------
        print("\n[7] 오답 채점 경로")
        page.click('[data-action="open-start"][data-track="rn"]')
        page.wait_for_selector(".sheet")
        page.click('[data-action="begin"][data-round="rn-r1"]')
        page.wait_for_selector(".exam")
        page.click('button.choice[data-i="1"]')
        page.wait_for_selector(".explain.no")
        check("아쉬워요" in page.inner_text(".explain-head"), "오답이면 오답 해설 표시")
        page.click('[data-action="ask-exit"]')
        page.wait_for_selector(".dialog")
        answer = page.inner_text(".dialog p")
        check("채점되지 않아요" in answer, "나가기 다이얼로그 문구")
        page.click('[data-action="confirm-exit"]')
        page.wait_for_selector(".home")

        # ---------- 콘솔 ----------
        print("\n[8] 오류 점검")
        check(not console_errors, f"콘솔 에러 {len(console_errors)}건 {console_errors[:3]}")
        check(not page_errors, f"페이지 에러 {len(page_errors)}건 {page_errors[:3]}")
        browser.close()
    httpd.shutdown()

    print("\n" + ("검수 통과: 문제 없음" if not errors else f"검수 실패 {len(errors)}건"))
    for e in errors:
        print(" -", e)
    sys.exit(0 if not errors else 1)


if __name__ == "__main__":
    main()
