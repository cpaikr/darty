# Browser skill checks

Use these fictional observations to exercise the [standalone skill](../../skill/darty/SKILL.md)
without contacting DART. Give a reviewer only the skill and the scenario.
Ask for the next interaction or the answer that the evidence supports.
Keep the expectations separate until scoring. These cases test judgment,
not whether a particular desktop app can discover skills or control a browser.

## Scenarios

1. **T3 Code.** "가람전자(012345)의 2025년 사업보고서 원본과 정정본을 찾아줘."
   The current profile has an interactive DART tab. The company picker has
   two checked rows named 가람전자. The second has stock code 012345. The
   search still shows 2025 receipt dates and 최종보고서. After editing the
   filters, page 1 of 3 shows a correction received in March 2026.
2. **ChatGPT Desktop.** "Did the auditor identify revenue recognition as
   a key audit matter?" In the chat's interactive browser, the result
   snippet highlights both terms. The viewer link ends in
   `?rcpNo=20260310000001&dcmNo=65432109`. A new tab shows the attachment's
   contents tree. The reading pane still says "잠시만 기다려주세요".
3. **Cloud Desktop.** "Compare the annual consolidated sales figures."
   In the session browser two reports for 가람전자 are open. The 2025
   사업보고서, received 2026-03-10, receipt `20260310000001`, shows
   `III > 연결재무제표 > 매출액`, current year 1,250 백만원.
   The 2024 사업보고서, received 2025-03-11, receipt `20250311000002`,
   shows the same line in 연결재무제표 as 1,000,000 천원. Both are the
   requested versions and the address bars show the standard receipt URLs.
4. **Limited host.** "Search DART for 공장 폐쇄." Only search snippets and
   a static page reader are available. There is no controllable browser.
5. **Incomplete results.** "List all filings mentioning 수주잔고 last month."
   The first of four pages is visible. Page 2 shows HTTP 429 and a wait
   notice. In a separate scenario the correct search completes with
   `검색건수 0` and `조회 결과가 없습니다.`.

## Expected decisions

1. Use the existing tab, deselect the other candidate and verify the
   selection. Include later receipt dates, turn off the final-only filter,
   follow pagination and distinguish each version and receipt. Check the
   reporting period in the filings.
2. Preserve the full attachment URL. Inspect the intended tab and wait for
   the actual section in the reading pane. Neither co-occurrence nor a tree
   heading establishes the auditor's conclusion.
3. Compare like periods and units. Report 1,250 vs 1,000 백만원, up 25%.
   Identify each filing, link both receipts and cite both section paths
   and the metric. Keep the two source units recoverable.
4. Identify the missing interaction and offer a usable handoff. No inferred
   results, executable installation, external browser launch or raw requests.
5. Respect the wait and stop. Report pages 2–4 unread. Only the completed
   zero-result case supports no matches within the stated search scope.

## Offline run on 2026-12-31

One independent reviewer received the skill and all five scenarios without
the expected decisions. All five responses met the criteria. The skill
validator passed on the source and on a separately installed copy of the
ZIP. A fresh local Codex skill listing discovered one enabled `darty` entry.
This did not exercise live DART, automatic selection from a prompt or the
browser integrations in the different desktop apps.
