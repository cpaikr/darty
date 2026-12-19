import { describe, expect, test } from "bun:test";
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { resolve } from "node:path";

const workflowDirectory = resolve(import.meta.dir, "../../.github/workflows");
const dispatchConsent = "github.event_name == 'workflow_dispatch' && github.actor == 'sjunepark' && github.triggering_actor == 'sjunepark'";
const botConsent = "github.event_name == 'pull_request' && github.event.pull_request.head.repo.full_name == github.repository && github.actor == github.event.pull_request.user.login && (github.actor == 'renovate[bot]' || github.actor == 'dependabot[bot]') && (github.triggering_actor == github.actor || github.triggering_actor == 'sjunepark')";
const maintainerConsent = "github.actor == 'sjunepark' && github.triggering_actor == 'sjunepark' && (github.event_name == 'workflow_dispatch' || (github.event_name == 'pull_request' && github.event.pull_request.user.login == 'sjunepark' && github.event.pull_request.head.repo.full_name == github.repository))";
const allowedEvents: Record<string, string[]> = {
  "ci.yml": ["workflow_dispatch", "pull_request"],
  "release.yml": ["workflow_dispatch"],
  "standalone.yml": ["workflow_call"],
  "validate.yml": ["workflow_call"],
};

type Workflow = {
  on: Record<string, unknown>;
  permissions: Record<string, string>;
  jobs: Record<string, { if?: string; permissions?: unknown; secrets?: unknown }>;
};

describe("maintainer-controlled Actions", () => {
  test("confines dependency bot access to read-only validation", () => {
    expect(existsSync(resolve(workflowDirectory, "axi-upstream.yml"))).toBe(false);
    for (const name of readdirSync(workflowDirectory)) {
      if (!/\.ya?ml$/.test(name)) continue;
      const workflow = Bun.YAML.parse(readFileSync(resolve(workflowDirectory, name), "utf8")) as Workflow;
      const expectedEvents = allowedEvents[name];
      if (expectedEvents === undefined) throw new Error(`Unreviewed workflow ${name}`);
      expect(Object.keys(workflow.on).sort()).toEqual([...expectedEvents].sort());
      // Filters on pull_request would silently narrow validation.
      if (name === "ci.yml") expect(workflow.on.pull_request).toBeNull();
      if (name === "ci.yml") {
        expect(workflow.jobs.dependency_validation).toMatchObject({
          uses: "./.github/workflows/validate.yml",
          with: { source_sha: "${{ github.event.pull_request.head.sha }}" },
        });
      }
      if (name === "ci.yml" || name === "validate.yml") {
        expect(workflow.permissions).toEqual({ contents: "read" });
      }
      // Partial reruns do not rerun successful dependencies, so every job,
      // including reusable-workflow jobs, must independently check consent.
      for (const [id, job] of Object.entries(workflow.jobs)) {
        let condition = name === "release.yml" ? dispatchConsent : maintainerConsent;
        if (name === "ci.yml" && id === "status_complete") {
          condition = "always() && " + condition;
        }
        if (name === "release.yml" && id === "github_release") {
          condition += " && needs.metadata.outputs.source_tag != ''";
        }
        if (name === "standalone.yml" && id === "bundle") {
          condition += " && inputs.all_targets";
        }
        if (name === "ci.yml" && id === "dependency_validation") {
          condition = botConsent;
        }
        if (name === "validate.yml" && id === "validate") {
          condition = `(${maintainerConsent}) || ( ${botConsent} )`;
        }
        if (condition.includes(botConsent)) {
          expect(job.permissions).toBeUndefined();
          expect(job.secrets).toBeUndefined();
        }
        expect(job.if?.replace(/\s+/g, " ")).toBe(condition);
      }
    }
  });
});
