# V3 integrity review · 14/12/2026

Baseline: `07f964f91c8d86f473bd3f923a18a8883bb8df1e`. Audit by one assistant using separate technical perspectives, not a claim of eleven independent agents or an NVIDIA recruitment test.

## Priorities and reproducible findings

- P0 — A signed grading receipt alone previously contributed to rank. A matched, verified opening is now required; missing openings remain in history. S/S+ require every coding question AC; the separate >80% threshold still requires at least two AC. Exact 80% does not pass. Key continuity is not proof of identity or independence.
- P0 — A structurally valid modified receipt with the same signature previously replaced a verified copy on merge. Prefer a verified copy, with deterministic conflict resolution on a cold cache. Cold-cache conflict still requires signature verification; static storage is not an authoritative ledger.
- P0 — Novelty was previously tracked separately per user-selected skill. Track exposure across skills and days, including unclosed attempts and the original question after a reserve swap. No extra progress or task IDs are created.
- P1 — Course hash mixed the evolving K2 snapshot with the curriculum version. Separate the stable curriculum hash and the per-paper manifest; keep the exact knowledge snapshot bound in the manifest. Existing frozen exams must be completed on their original checkout. Empty expected output is permitted when the independent oracle agrees; receipts must match frozen metadata.
- P1 — The technical 35-minute timer previously lacked the concrete 20-minute foundation exercise once the lesson was locked. Add answer-free exercises for the eleven days and preserve the 8/20/7 split, IDs, schedule and stored history.
- P2 — Add regression coverage for receipt synchronization, missing openings, incomplete AC, novelty, frozen knowledge, task prompts, browser reload and a different browser timezone. Browser testing tools are installed in a temporary runner directory, not added to the static app.

## Research and decisions

1. Donoghue & Hattie (2021), meta-analysis of 242 studies: practice testing and distributed practice have substantial support; https://doi.org/10.3389/feduc.2021.581216.
2. Butler (2010), retrieval and transfer: https://pubmed.ncbi.nlm.nih.gov/20804289/. These studies support the instructional direction, not a promised effect size for timed C++ OA or the exact 1/3/7/14-day spacing.
3. HackerRank official test case guidance: https://support.hackerrank.com/articles/3245197419-test-cases-in-coding-questions. Distinguish actual platform grading from the stricter internal whole-question AC policy.
4. OWASP HTML5 security: https://cheatsheetseries.owasp.org/cheatsheets/HTML5_Security_Cheat_Sheet.html. Browser storage and client UI are not a trust boundary.
5. Playwright CI: https://playwright.dev/docs/ci. Test the exact revision before merging.

## Verification

- Container cannot resolve github.com. The exact baseline validation module was reconstructed and matched to its Git blob SHA. Focused Node 22 regression reproduced four of five failures on baseline and passed all five with the new module.
- First branch commit `07dec4b8663702cdfea17f50fd5c29e71fad2d87`: 139/139 Node 22 and 139/139 Node 24 tests passed, no skips; https://github.com/HoangDuc1003/what_sup_today/actions/runs/49218449340.
- The next commit adds browser coverage and technical prompts. See its own CI results, not the earlier commit's status.

## Limits / next gates

No real candidate evidence, trusted examiner identity, independently generated secret exam bank, server-authoritative time, live Supabase account, actual mobile device or measured NVIDIA acceptance probability is asserted. All repository fixtures are public development tests. The app cannot guarantee no AI or outside help, detect semantically paraphrased questions, prevent manual storage deletion, or certify independent performance merely from a signature. Keep external judge and evidence in the examiner's separate environment. Compare the full public key through a trusted channel. Do not treat public problems as sealed validation or use leaked recruitment material.
