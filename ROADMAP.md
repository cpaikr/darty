# Roadmap

## Current

On 2026-12-31 we deprecated the direct-access CLI, Rust SDK and Node SDK.
Stop feature development and new deployments of those clients. Retain the
source, releases, fixtures and installation notes for existing users and
maintenance. The [original design](VISION.md) and tasks below are historical.

For occasional research, maintain the [browser skill](skill/darty/SKILL.md)
and its [offline checks](evals/skill/browser.md). We could not verify a
request limit for direct clients, and other users on a shared network could
lose access. The December connectivity incident
did not establish what triggered the failures. The skill respects the same
access restrictions and does not run as an automatic fallback.

## Previous client work

The `view-report` fix for shells listing related filings
([#49](https://github.com/cpaikr/darty/issues/49)) and the October 2026 RustSec
dependency updates shipped in v0.7.1.
[CLI upgrade](plans/cli-upgrade.md) and bare `darty` printing root help shipped
in v0.7.0.
[CLI version checking](plans/cli-version-checking.md) shipped in v0.6.3.
The Windows installer upgrade fix and unattended installation guidance shipped
in v0.6.4.
Cross-process request pacing shipped in v0.6.2; its
[progress record](tasks/issue-37-request-pacing.md) preserves the evidence.
The Rust rewrite and workflow evaluation repair are complete. The [readiness evidence](docs/research/agent-workflow-readiness.md)
remains a bounded diagnostic result, not a claim of reliable autonomous research;
[release approvals](docs/release.md#release-approvals) remain separate gates.

## Inactive client backlog

- [Expand held-out CLI workflow evals](tasks/expand-cli-workflow-evals.md)
- [Make DART industry codes discoverable](tasks/discover-industry-codes.md)
- [Support XBRL views](tasks/support-xbrl-views.md)
- [Improve large report content windows](tasks/improve-large-report-content-windows.md)
- [Repair disclosure-type provenance](tasks/repair-disclosure-type-provenance.md)

## Completed records

These records preserve completed scope, decisions, and validation. They do not
set current release status or authorize another run.

- [Rust SDK, Node SDK, and CLI rewrite](plans/rust-sdk-node-sdk-cli-rewrite.md)
- [Standalone CLI delivery](plans/standalone-cli-delivery.md)
- [Release automation transition](plans/retire-release-please.md)
- [Workflow evaluation repair](plans/repair-workflow-evaluation.md)
- [CLI guidance and readiness measurement](plans/validate-agent-workflow-readiness.md)
- [CLI version checking](plans/cli-version-checking.md)
