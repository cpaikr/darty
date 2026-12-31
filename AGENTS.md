# AGENTS.md

Use the standalone [browser skill](skill/darty/SKILL.md) for new DART research.
It uses the current host's interactive browser. Validate skill changes with
the [offline scenarios](evals/skill/browser.md).

The direct-access CLI and SDKs are [deprecated](ROADMAP.md#current). For
maintenance, keep the eight read-only operations in `crates/darty`, with
the Rust CLI and asynchronous Node SDK as adapters.
Start with [README.md](README.md) for release availability,
[local checks](README.md#contributor-checks) and the
[document map](README.md#documentation). Read the relevant research and
specifications before changing wire, parser or capability behavior.

Edit the skill source and its resources before refreshing installed copies.
Preserve source URLs, receipt numbers and section locators. Report material
warnings and unread pages or content windows. An incomplete search cannot
establish absence.

## Release and Publishing

- Read `docs/release.md` before release work.
- Prepare releases through reviewed `package.json` version commits, then use
  the explicit source-tag procedure in `docs/release.md` only after exact-commit
  CI succeeds. Do not move or reuse a release tag.
- Keep `CHANGELOG.md` as release history through `v0.5.0`. GitHub generated
  release notes own later release summaries; do not maintain a second
  changelog line.
- Public GitHub Releases own standalone CLI archives, Rust SDK archives, and
  platform-specific Node SDK tarballs; npm registry publishing is retired.
  Node SDK installation is separate from CLI installation.
- All CI jobs, including cross-builds and automated runtime certification,
  stay on Linux. Do not infer macOS/Windows runtime certification from successful
  cross-builds. The release runbook owns the target-specific evidence.
- Publication, paid model evals, and human production approval remain separate
  gates. Never infer them from repository completion or passing tests.

## Working Rules

- Keep diffs small and edit the canonical document instead of repeating facts.
- Do not recreate a TypeScript conformer or npm CLI installation path.
- Document only commands in `package.json` or direct Cargo commands in CI.
- Preserve independent wire fixtures and CLI expectations. Do not regenerate
  acceptance expectations from the implementation to hide a contract change.
- Keep the implementation read-only and reference-first unless product docs
  change that contract.
- Update nearby tests and docs together when behavior, contracts, or evidence
  changes.
- Label source claims as observed, inferred, project decision, or unknown when
  the distinction matters.
