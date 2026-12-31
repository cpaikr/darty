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

## Access for non-developers

**Open as of 2027-01-01.** Users should be able to install the skill and
ask their AI agent to find a filing. We cannot assume they can set up a
VPN, obtain a proxy or troubleshoot a connection. We have not selected
any of the three options below.

The user reported that restarting the modem and router did not restore
access. We do not know whether the public IP changed. The same Mac could
reach DART through a phone hotspot, and Proton VPN also worked. That led
us to consider a user-managed VPN. Both methods can change the route and
the public IP address DART sees. These results do not establish an IP ban
or verify that an agent could complete a search and read a filing.

A proxy setting only tells an app where to send requests. To change the
public IP that DART sees, the proxy must send them from a different
address. A user or the project could run that server on another network
without buying a proxy subscription.

| Option discussed | What users would need to do | What it means for Darty |
| --- | --- | --- |
| A. User-managed VPN | Set up a VPN that covers the agent's browser. | Darty runs no service. A VPN extension in a different browser would leave the skill's connection unchanged. |
| B. User-supplied proxy | Find and configure a proxy the host app can use. | The skill depends on the host's proxy support. A setting in the deprecated CLI or SDKs would have no effect on the browser. |
| C. Darty-operated service | Ask the agent as usual, with no separate network setup. | Maintainers would need to integrate and run the service, pay for hosting and protect users' searches. A restriction on a shared IP could affect everyone using it. |

For now, the [skill](skill/darty/SKILL.md#report-what-you-verified) stops
on a refusal, rate limit, challenge or persistent load error. It never
switches networks to evade a restriction. It reports what remains unread
and can work from a filing the user supplies. An incomplete search cannot
establish that no filings matched.

The next decision is whether that experience is sufficient when the host
browser cannot reach DART. If users need more, who could provide permitted
access without asking them to manage a network connection?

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
