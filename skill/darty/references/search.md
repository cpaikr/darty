# Finding disclosures in DART

Use the current labels in [공시통합검색](https://dart.fss.or.kr/dsab007/main.do?option=corp).
If the layout has changed, start at [DART](https://dart.fss.or.kr/) and
follow 공시서류검색 to 공시통합검색. Check the [DART search guide](https://dart.fss.or.kr/guide/main.jsp?menu=122)
for the site's current search syntax.

## Choose a search

| Question | Control or report to try |
| --- | --- |
| What did this company file? | 회사명, then 기간 and 공시유형 |
| Which filings have a title or section heading? | 보고서명 or 보고서 목차명 |
| Which submissions discuss a topic? | 본문내용, then 문서유형 for 본문, 첨부문서 or 전체 |
| What does the business do? | 정기공시, 사업보고서, 사업의 내용 |
| How did financial results change? | 사업보고서, 반기보고서 or 분기보고서, then 재무에 관한 사항 and the relevant notes |
| What did the auditor report? | 감사보고서 or 연결감사보고서, including attachments. Locate 감사의견 or 핵심감사사항 as requested. |
| Was a transaction proposed or completed? | 주요사항보고서 for the event, 증권신고서 for issuance terms, relevant corrections and completion reports for the outcome |
| Who reported a holding? | 지분공시, then the relevant 대량보유 or 임원ㆍ주요주주 report. Check the reporting person as well as the issuer. |

The search mode 전체 can group several kinds of hits. Choose the specific
mode before interpreting totals. Use 상세검색 or 고급검색 if available for
additional filters. Confirm the resulting filter values before reading rows.

## Resolve the entity and period

- Use 회사명/종목코드 and 찾기. A 회사명찾기 popup may have several rows
  checked. Match the registered name, market and stock code or confirm the
  profile in 기업개황. Deselect unrelated rows, confirm the selection and
  check it on the main form. Preserve leading zeros. A six-digit stock code
  and an eight-digit DART company code identify different things.
- Distinguish 공시대상회사 from 제출인. Ask for clarification only if the
  remaining candidates would change the answer.
- 기간 filters 접수일자. A December 2025 year-end 사업보고서 can appear in
  2026. For a fiscal-period question include later filings and verify the
  covered period in the document. For an as-of question apply the cutoff
  to corrections too.
- Check 최종보고서. For an original, amendment history or a historical
  cutoff, clear the final-only filter and inspect the original and each
  relevant 정정 filing. Distinguish a corrected attachment from a corrected
  main report. Keep each version's receipt and date separate.

## Find text and check coverage

Enter the expression in 본문내용. A space requires both terms (`매출 감사`),
`매출|수익` allows either, `매출!수익` excludes the second, and
`"핵심감사사항"` looks for the phrase. Check 동의어 if variants matter and
record whether expansion was used. Two hits anywhere in a document do not
establish that the auditor discussed them together.

For example, to find revenue recognition in an auditor's key audit matters,
search for `수익인식 핵심감사사항` with attachments included. Open the matched
audit report and check that the matter itself mentions revenue recognition.

After 검색, wait for the result count and rows to update. Keep the filters
and sort fixed across pages. Record 검색건수, the pages reviewed and any
remaining pages. For company histories over ten years, use non-overlapping
receipt-date windows of at most ten years. Keep distinct attachments under
the same receipt when they carry different evidence.

Only report zero matches after a completed search shows an explicit empty
result such as `검색건수 0` or `조회 결과가 없습니다.` with the intended filters.
State the query, dates and scope. A blank panel, stale rows, missing viewer
body or error dialog leaves the corresponding evidence unverified.
