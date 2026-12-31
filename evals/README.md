# Evals

## Browser skill

Use the [offline browser scenarios](skill/browser.md) to evaluate the
[current skill](../skill/darty/SKILL.md). Check that a detached copy can
resolve every local reference and that its invocation metadata matches
the folder name. Do not use the CLI runners to test this skill.

The [September evaluation](skill/evaluation.md) and [invocation revision](skill/invocation-2026-09-11.md)
cover the earlier CLI skill only.

## Legacy CLI tracks

The remaining instructions concern the [deprecated clients](../ROADMAP.md#current).
[The release runbook](../docs/release.md) owns artifact availability and validation.

| Track | Command | Boundary |
|---|---|---|
| Fixed body search | `bun run eval:cli:search-body` | Live stdout envelope and filing references |
| Fixed report workflow | `bun run eval:workflow:cli` | Company → filings → TOC → section, plus deterministic citation/comparison checks |
| Agent body search | `bun run eval:agent-cli:search-body` | Model-selected CLI arguments and invocation |
| Agent research workflow | `bun run eval:workflow:agent` | Exact-section citation and related-filing comparison with a final-answer judge |

The runners default to `target/release/darty`. Set `DARTY_CLI` to the absolute
path of an installed executable to evaluate that exact artifact. Rust owns
argument validation; trace assertions read normalized `result.request` fields
from successful CLI output. The fixed tracks do not judge prose; the separate agent research workflow owns the explicit
final-answer rubric and judge rather than making answer quality an implied
property of every runner. [Workflow scoring and diagnostics](workflows/README.md)
define final-evidence selection, citation membership, bounded observed windows,
and distinct loop/judge failure outcomes.

## Boundaries

- Deterministic tests and the black-box judge assert schemas, errors, arguments,
  identifiers, ordering, stdout/stderr, and exit behavior.
- Live CLI evals check source-dependent scenario usefulness, not golden bytes.
- Agent invocation evals assert objective tool traces. The research workflow
  track adds a separate final-answer judge because citation fidelity and a
  multi-filing comparison require a subjective answer-quality decision.
- Live and hosted-model checks are manual because upstream and model
  availability are not deterministic CI dependencies.

## Running

Build the local executable with `bun run build`, or set `DARTY_CLI` to an
existing installed executable. Fixed evals do not require an OpenAI key:

```sh
bun run eval:cli:search-body
bun run eval:workflow:cli
```

The agent eval requires `OPENAI_API_KEY`, normally through `.env.local` and
Varlock:

```sh
bun run env:check
bun run eval:agent-cli:search-body
```

The model-assisted research workflow uses the same key and can use a separate
judge model:

```sh
bun run eval:workflow:agent
```

Set `OPENAI_MODEL` and optionally `OPENAI_JUDGE_MODEL` to select the agent and
final-answer judge models. This track is live and model-dependent; it is an
opt-in manual/readiness check and is never a credential-free CI requirement.

`OPENAI_MODEL` overrides the agent runner's default.

## Gate policy

The deterministic gate covers the wire lock, Rust checks, tooling/Node facade
typechecks and tests, CLI judge, mutation proof, and SDK consumer checks.
[The release runbook](../docs/release.md) owns CI and artifact certification
requirements; adapting these runners does not establish completed artifact checks.
Live/model evals remain manual. Run the default-model agent eval and the
research workflow eval before release-readiness signoff when changing CLI
contracts, the eval harness, or answer-quality prompts. A passing workflow
scenario requires both deterministic trace criteria and the final-answer
judge; inspect the ignored artifact before treating a pass as release evidence.

Model-in-the-loop runs write ignored JSON artifacts under
`.tmp/evals/<suite>/<timestamp>/`. They retain public locators, request dates,
content windows, output fingerprints, response/tool counts, structured failure
categories, deterministic gate results, and judge status/score. Source bodies,
model transcripts, free-form failures, and judge prose stay in memory under the
[provider retention policy](../docs/research/dart-provider-qualification.md#retention).
The [readiness evidence](../docs/research/agent-workflow-readiness.md) owns the
declared diagnostic sample and its release implications.
