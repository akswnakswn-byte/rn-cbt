#!/usr/bin/env python3
"""rn-cbt 검수 스크립트
- data.js 문항 데이터 무결성(문항 수, 과목명, 5지선다, 정답 인덱스, 해설, 팁, ID 중복)
- 실제 화면에서 두 트랙 완주 → 채점 → 영역별 막대 → 전체 해설 → CTA 토스트
- 콘솔 에러·페이지 에러 0건
실행: python3 validate.py   (playwright 필요)
"""
import http.server
import json
import os
import socketserver
import sys
import threading

from playwright.sync_api import sync_playwright

ROOT = os.path.dirname(os.path.abspath(__file__))
PORT = 8012
EXPECT = {"rn": 30, "nclex": 25}
TOTAL_EXPECT = 55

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
                  questions: t.questions.map(q => ({
                    id: q.id, subject: q.subject, type: q.type,
                    nChoices: q.choices.length,
                    answer: q.answer,
                    explanation: q.explanation || "",
                    tip: q.tip || "",
                    stem: q.stem || "",
                    choices: q.choices,
                    hasDiagram: !!q.diagram,
                    diagramHasSvg: !!q.diagram && q.diagram.indexOf("<svg") > -1
                  }))
                }))
              };
            }"""
        )
        print("\n[1] 데이터 무결성")
        check(len(data["tracks"]) == 2, f"트랙 2개 (실제 {len(data['tracks'])})")
        all_ids, grand = [], 0
        for t in data["tracks"]:
            tid, qs = t["id"], t["questions"]
            grand += len(qs)
            check(len(qs) == EXPECT.get(tid, -1), f"{tid}: {len(qs)}문항 (기대 {EXPECT.get(tid)})")
            bad = []
            for q in qs:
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
            check(not bad, f"{tid}: 문항 필드 이상 {bad if bad else '없음'}")
            used = {q["subject"] for q in qs}
            check(used == set(t["subjects"]), f"{tid}: 모든 과목에 문항 배분 {sorted(used)}")
            counts = {s: sum(1 for q in qs if q["subject"] == s) for s in t["subjects"]}
            print(f"       {tid} 과목 분포: {counts}")
        check(grand == TOTAL_EXPECT, f"총 {grand}문항 (기대 {TOTAL_EXPECT})")

        # ---------- NCLEX 영어 전용 검사 ----------
        hangul = __import__("re").compile("[\uac00-\ud7a3]")
        nc = next(t for t in data["tracks"] if t["id"] == "nclex")
        ko_stem = [q["id"] for q in nc["questions"] if hangul.search(q["stem"])]
        ko_choice = [q["id"] for q in nc["questions"] if any(hangul.search(c) for c in q["choices"])]
        no_ko_exp = [q["id"] for q in nc["questions"] if not hangul.search(q["explanation"]) or not hangul.search(q["tip"])]
        check(not ko_stem, f"NCLEX 발문 100% 영어 (한글 포함 {ko_stem})")
        check(not ko_choice, f"NCLEX 선택지 100% 영어 (한글 포함 {ko_choice})")
        check(not no_ko_exp, f"NCLEX 해설·팁 한국어 포함 ({no_ko_exp})")
        sata_stems = [q["id"] for q in nc["questions"] if q["type"] == "sata" and "Select all that apply" not in q["stem"]]
        check(not sata_stems, f"SATA 발문에 'Select all that apply.' 포함 ({sata_stems})")
        rn = next(t for t in data["tracks"] if t["id"] == "rn")
        rn_en = [q["id"] for q in rn["questions"] if not hangul.search(q["stem"])]
        check(not rn_en, f"간호사 국시 트랙은 한국어 유지 ({rn_en})")
        check(len(all_ids) == len(set(all_ids)), "문항 ID 중복 없음")
        # 그림(도식) 문항
        for tid, minimum in (("rn", 2), ("nclex", 3)):
            tr = next(t for t in data["tracks"] if t["id"] == tid)
            dia = [q["id"] for q in tr["questions"] if q["hasDiagram"]]
            bad_svg = [q["id"] for q in tr["questions"] if q["hasDiagram"] and not q["diagramHasSvg"]]
            check(len(dia) >= minimum, f"{tid}: 그림 문제 {len(dia)}문항 (최소 {minimum}) {dia}")
            check(not bad_svg, f"{tid}: 그림 문항에 SVG 마크업 포함 ({bad_svg})")
        print(f"       버전 {data['version']}")

        # ---------- 홈 화면 ----------
        print("\n[2] 홈 화면")
        body = page.inner_text("body")
        check(page.locator(".track-card").count() == 2, "트랙 카드 2개")
        check("국시도 NCLEX도" in body, "히어로 문구 '국시도 NCLEX도 실전으로 답한다'")
        check("간호사 국가고시 30제" in body and "NCLEX-RN NGN 25제" in body, "히어로 서브에 30제·25제 표기")
        check("요양보호사" not in body and "간호조무사" not in body, "RN·NCLEX 전용: 국내 보조인력 시험 문구 없음")
        check("만든 사람" not in body and page.locator(".badge-card").count() == 0, "'만든 사람' 배지 없음")
        # 참고 문헌 섹션 (첫 소개 페이지)
        refs = page.locator("section.refs")
        check(refs.count() == 1, "홈에 참고 문헌(References) 섹션 1개")
        refs_text = page.inner_text("section.refs") if refs.count() else ""
        for needle in ("참고 문헌", "NCSBN", "Silvestri", "Brunner", "Maternal Child Nursing Care", "국시원", "출제기준", "법제처"):
            check(needle in refs_text, f"참고 문헌에 '{needle}' 표시")
        if refs.count():
            refs_box = refs.bounding_box()
            check(bool(refs_box) and refs_box["width"] > 0 and refs_box["height"] > 0, "참고 문헌 섹션이 화면에 렌더링됨")
            overflow = page.evaluate("() => document.documentElement.scrollWidth - document.documentElement.clientWidth")
            check(overflow <= 1, f"참고 문헌 추가 후 가로 스크롤 없음 (넘침 {overflow}px)")

        # ---------- 트랙 완주 ----------
        for tid, n in EXPECT.items():
            print(f"\n[3] {tid} 완주")
            page.goto(f"http://127.0.0.1:{PORT}/index.html", wait_until="load")
            page.evaluate("localStorage.clear()")
            page.reload(wait_until="load")
            page.wait_for_selector(f'[data-action="open-start"][data-track="{tid}"]')
            page.click(f'[data-action="open-start"][data-track="{tid}"]')
            page.wait_for_selector(".sheet")
            sheet = page.inner_text(".sheet")
            check(page.locator(".sheet-stats b").first.inner_text() == str(n), f"{tid}: 시작 시트에 {n}문항 표시")
            page.click('[data-action="begin"]')
            page.wait_for_selector(".exam")
            track = next(t for t in data["tracks"] if t["id"] == tid)
            for i, q in enumerate(track["questions"]):
                if q["hasDiagram"]:
                    svg = page.locator(".q-diagram svg")
                    if svg.count() != 1:
                        check(False, f"{tid} {q['id']}: 그림 1개 렌더 기대 (실제 {svg.count()})")
                    else:
                        box = svg.first.bounding_box()
                        ok = bool(box) and box["width"] > 0 and box["height"] > 0
                        check(ok, f"{tid} {q['id']}: 그림 렌더 {'%.0fx%.0f' % (box['width'], box['height']) if box else 'none'}")
                ans = q["answer"]
                idxs = ans if isinstance(ans, list) else [ans]
                for k in idxs:
                    page.click(f'button.choice[data-i="{k}"]')
                if isinstance(ans, list):
                    page.click('[data-action="submit-sata"]')
                page.wait_for_selector(".explain", timeout=5000)
                label = page.inner_text(".explain-head")
                if not (label.startswith("정답") or label.startswith("Correct")):
                    check(False, f"{tid} {q['id']}: 정답 처리 실패 ({label})")
                if q["tip"] and not any(k in page.inner_text(".explain") for k in ("암기 팁", "Key point")):
                    check(False, f"{tid} {q['id']}: 해설에 팁 누락")
                page.click('[data-action="next"]')
                page.wait_for_timeout(60)
            page.wait_for_selector(".result", timeout=8000)
            score = page.inner_text(".score-ring b")
            check(score == "100", f"{tid}: 만점 경로 {score}점")
            line = page.inner_text(".score-line")
            check(f"{n}문항 중 {n}문항 정답" in line, f"{tid}: 채점 문구 '{line}'")
            bars = page.locator(".bar-row").count()
            check(bars == len(track["subjects"]), f"{tid}: 영역별 막대 {bars}개")
            check(page.locator(".weak-note.ok").count() == 1, f"{tid}: '약점 없음' 표시")
            # 전체 해설
            page.click('[data-action="review"][data-mode="all"]')
            page.wait_for_timeout(150)
            rv = page.locator("details.rv").count()
            check(rv == n, f"{tid}: 전체 해설 {rv}개")
            empties = page.evaluate(
                """() => [...document.querySelectorAll('details.rv .rv-exp')].filter(e => !e.textContent.trim()).length"""
            )
            check(empties == 0, f"{tid}: 빈 해설 0건")
            # CTA
            check(page.locator(".cta-card").count() == 1, f"{tid}: 결과 CTA 카드 1개")
            cta_key = "kmong-nclex"
            page.click(f'[data-cta="{cta_key}"]')
            page.wait_for_timeout(250)
            toast = page.inner_text("#toast")
            check("준비 중" in toast, f"{tid}: 빈 링크 CTA → 토스트 '{toast}'")
            # 기록 저장
            store = page.evaluate("() => JSON.parse(localStorage.getItem('nursingCBT.v1') || '{}')")
            check(bool(store.get("results", {}).get(tid)), f"{tid}: 결과 localStorage 저장")

        # ---------- NGN 특징 ----------
        print("\n[3-1] NCLEX NGN 특징")
        page.goto(f"http://127.0.0.1:{PORT}/index.html", wait_until="load")
        page.evaluate("localStorage.clear()")
        page.reload(wait_until="load")
        page.click('[data-action="open-start"][data-track="nclex"]')
        page.click('[data-action="begin"]')
        page.wait_for_selector(".exam")
        check(page.locator(".ngn-key").count() == 1, "문제 화면에 NGN 영문 키워드 표시")
        check("stridor" in page.inner_text(".ngn-key"), "키워드 내용 노출")
        page.click('[data-action="ask-exit"]')
        page.click('[data-action="confirm-exit"]')
        sata = page.evaluate("() => window.QUIZ_DATA.tracks.find(t=>t.id==='nclex').questions.filter(q=>q.type==='sata').length")
        check(sata == 5, f"NCLEX SATA {sata}문항 (기대 5)")

        # ---------- 오답 채점 경로 ----------
        print("\n[4] 오답 채점 경로 (rn 1번 오답)")
        page.goto(f"http://127.0.0.1:{PORT}/index.html", wait_until="load")
        page.evaluate("localStorage.clear()")
        page.reload(wait_until="load")
        page.click('[data-action="open-start"][data-track="rn"]')
        page.wait_for_selector(".sheet")
        page.click('[data-action="begin"]')
        page.wait_for_selector(".exam")
        page.click('button.choice[data-i="1"]')  # rn-01 정답은 0번
        page.wait_for_selector(".explain.no")
        check("아쉬워요" in page.inner_text(".explain-head"), "오답이면 오답 해설 표시")
        page.click('[data-action="ask-exit"]')
        page.wait_for_selector(".dialog")
        page.click('[data-action="confirm-exit"]')
        page.wait_for_selector(".home")
        check(True, "시험 중 나가기 다이얼로그 동작")

        # ---------- 콘솔 ----------
        print("\n[5] 오류 점검")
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
