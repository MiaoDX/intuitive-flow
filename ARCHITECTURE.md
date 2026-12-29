# Architecture

`intuitive-flow` is a portable operating kit for AI-agent-developed repos. It
does not own an application runtime. It owns a small set of human docs, reusable
agent skills, and install/update automation for Claude Code, Codex, GSD, gstack,
MCP fetch tooling, and related skill sources.

## System Shape

```text
human docs
  README.md, ARCHITECTURE.md, STATUS.md, docs/human/**
  supporting doctrine: BELIEFS.md
        |
        v
agent guidance
  AGENTS.md, CLAUDE.md
        |
        v
reusable workflows
  skills/*/SKILL.md + optional skills/*/{references,templates,scripts}
        |
        v
install and sync pipeline
  scripts/update.sh -> scripts/tasks/* -> scripts/lib/*
        |
        v
local/global agent surfaces
  ~/.claude, ~/.codex, ~/.agents, vendor/gstack

local git hooks
  .githooks/pre-commit
```

<p align="center">
  <img src="docs/assets/architecture.svg" alt="Intuitive Flow architecture from human docs through local guidance and skills to installed agent surfaces" width="900">
</p>

The root docs define what the project is. Agent guidance files define how
Claude Code and Codex should operate inside a repo. `skills/` is the canonical
repo-owned skill source and install surface, and scripts install and sync those
workflows into local agent tooling.

## Human Documentation Contract

The current human-facing source of truth is intentionally small:

- `README.md` gives orientation, install commands, and the public project map.
- `ARCHITECTURE.md` names subsystems, contracts, extension points, and proof
  boundaries.
- `STATUS.md` records current state, supported commands, and active maintenance
  focus.
- `docs/human/**` holds human-facing detail that should not bloat the root docs.
  `docs/human/agent-harness-references.md` is the durable reference ledger for
  external Claude Code, Codex, AGENTS.md, and field-practice lessons that shape
  this repo's harness.

Everything else is lower tier by default. `docs/assets/**` supports root docs,
`vendor/**` is external tooling, and planning or execution artifacts are
evidence unless a human doc promotes them.

`BELIEFS.md` is supporting doctrine: it explains the philosophy behind the
workflow, but it is not the active source for current commands, installed
surfaces, or maintenance state.

## Agent Guidance Contract

`AGENTS.md` and `CLAUDE.md` are starter guidance for this repo and examples for
target repos. They should remain self-contained enough for their host agents to
act without chasing a long manual. When they name first-read human docs,
`STATUS.md`, `README.md`, and `ARCHITECTURE.md` should stay bounded enough to
serve as orientation instead of startup-time history dumps.

Flow applies that boundary when an explicit project integrator updates an
existing first-read project-status document: 120 lines is the soft cleanup
budget and 200 lines is the hard closeout limit. The integrator compacts stale
history before commit; workers and unassigned task sessions still leave shared
status untouched. Repositories may duplicate the numeric check in deterministic
hooks or CI, but installed skills do not add hooks or run AI inside commit
hooks.

Target repos should not inherit these files wholesale. `$intuitive-init`
combines local repo evidence, any available `/init` output, and Intuitive Flow
defaults into project-local startup harnesses: `AGENTS.md`, `CLAUDE.md`, long
`docs/agents/**` runbooks, and small task-routed orientation entrypoints.

## Skill Contract

Each reusable workflow installs from `skills/<name>/SKILL.md`. A skill should
describe when it activates, how it should run, and what output or side effects
are expected.

The skill layer has two execution boundaries:

- Tiny concrete tasks may use `$intuitive-flow` directly when the task is
  bounded, locally verifiable, and does not need a durable plan.
- Complex, ambiguous, or plan-backed tasks should make planning explicit before
  execution. `$intuitive-flow` is the final executor, not a hidden planning
  substitute.

The recommended complex planning-to-execution workflow is risk-routed:

```text
idea or draft plan
  -> intuitive-shape when product value, appetite, or bet selection is unsettled
  -> plan review
     -> cross-review when an existing proposal needs a bounded second opinion
     -> plan entropy when assumptions or proof are weak
     -> planning-loop/autoplan when independent scouts add value
     -> grill-batch when a human/domain decision remains
  -> canonical plan reconciliation
  -> plan prose gate (opt-in shadow form check)
  -> preflight
  -> intuitive-flow execution
```

`$intuitive-flow` remains the stable user-facing trigger and compatibility
router, but the recommended path treats it as the execution orchestrator after
an approved plan or `$intuitive-preflight` contract exists. Unsettled product ideas route to `$intuitive-shape`; other vague prompts
route to plan entropy mode, `$agent-planning-loop`, grill-batch, or preflight instead of hiding planning inside execution.

The planning owners are intentionally separate:

- `$cross-review` owns lightweight post-proposal challenge through two to four
  independent reviewer skills, one main-session judgment, and at most two
  rounds. It does not plan from scratch or implement its recommendation.
- `$intuitive-reduce-entropy` owns repo entropy mode for maintenance discovery
  and plan entropy mode for idea or plan hardening.
- `$grill-with-docs-batch` owns decision quality against domain language,
  current docs, and durable boundaries.
- Flow's internal plan prose gate checks writing form after decision
  reconciliation. During the trial it runs on request or before handing a long
  plan to another reviewer, reports outside the plan,
  and never rewrites the canonical plan. Summary-only events persist in the
  user-local XDG state directory so weekly analysis does not mutate target
  repositories or canonical plans.
- `$intuitive-preflight` owns the executable contract: scope, non-goals,
  acceptance, verification gates, route, worker strategy, and stop conditions.
- `$intuitive-flow` owns implementation, integration, proof, docs alignment, and
  closeout after a plan or preflight contract is accepted.

Durable Flow execution auto-commits each coherent verified owned slice. The
execution request supplies that commit authority; it does not require a second
commit prompt. Flow stages only owned paths or hunks and leaves unrelated dirty
work untouched. It may finish with owned changes uncommitted only when a current
user instruction, repo/phase policy, review-only boundary, unsafe same-file
overlap, or unresolved blocker is named explicitly.

Plan selection is shared in `skills/_shared/references/plan-paths.md`. Reuse
the selected canonical source and existing repository conventions. Without a
convention, recommend `docs/plans/MM-DD-<slug>.md`; prefer a creation-date prefix
when naming is unconstrained, and do not rename existing plans merely for style.

Durable execution may run directly in the main session for bounded sequential
work. Delegate when parallelism, context isolation, durable logs, or recovery
adds value. Both surfaces retain the same ownership, proof, and checkpoint rules.
Proof handoffs name commands, observed behavior, and success conditions rather
than ambiguous numbered confidence levels.

Durable execution state is portable across target repos. Installed skills
discover and preserve repo-defined project-status and task-resume surfaces
before using Intuitive defaults. One task control plane writes each task's
capsule and canonical state; bounded workers return evidence; only an explicit
project integrator writes a shared project-status surface. A missing project
status file is not created by Flow. Terminal task state leaves the active
namespace after canonical evidence is reconciled, using an existing local
history policy only when the target repo already requires one.

The default public choices are `$intuitive-flow`, `$intuitive-refactor`,
`$intuitive-reduce-entropy`, `$intuitive-shape`, and `$research`. `$agent-planning-loop`,
`$cross-review`, `$grill-with-docs-batch`, `$intuitive-preflight`, `$intuitive-doc`,
`$intuitive-init` and `$intuitive-tests` remain installed as routed specialists.
Delegation mechanics live in the shared reference and are not exposed as a
standalone skill. `$intuitive-squash` is installed by default and
`$intuitive-port-worktree` is routed; both retain explicit invocation policies.
`$intuitive-shape` is the default upstream decision skill: it
turns raw ideas into bounded `BET`, `RESEARCH`, `RESHAPE`, or `PASS` decisions,
then hands accepted work to the existing canonical plan/preflight route. It
does not own implementation or a second project-state artifact. Its narrow trigger supports implicit invocation and explicit Flow routing. It stays out of
settled tiny fixes, incident diagnosis, ordinary bug repair, and approved
execution; paired behavioral evidence and lossless handoff proof support its
default installation.
`$research` owns evidence-led multi-source investigation using existing
retrieval and delegation surfaces; it does not add a search engine or research
runtime dependency. Changed-code
reuse/quality/efficiency review is a mode of `$intuitive-refactor`, not a
separate default skill. `scripts/default-skill-allowlist.txt` is the complete
managed portfolio across repo-owned, external, GStack, and GSD skills; parsed
tier and host fields determine the installed surface.
`docs/human/skill-self-improvement-audit.md` records the human-facing role of
the complete default surface, including external and managed wrappers.
`$intuitive-preflight` owns approval-ready preflight contracts before a plan or
vague task starts: context package, scope, non-goals, definition of done,
verification, route, worker strategy, and main-session `/goal` wording.
`$intuitive-reduce-entropy` must choose repo entropy mode or plan entropy mode
before auditing. Repo entropy mode owns maintenance candidate discovery; plan
entropy mode owns idea/plan blind spots before grill-batch and preflight.
`gstack-autoplan` is a risk-triggered planning-stage unknown-unknown scout, not
a mandatory Flow execution precheck.
Open-ended architecture discovery runs the `$codebase-design` plus
`$plan-eng-review` / `$gstack-plan-eng-review` sequence first, may use the
allowlisted external `improve-codebase-architecture` skill for extra
report-only candidate discovery, and returns accepted cleanup to
`$intuitive-refactor` for the scope gate and execution.

Repo-owned skills are authored directly under `skills/<name>/SKILL.md`. The
local sync preserves Claude-only `disable-model-invocation` metadata for Claude
Code and removes that unsupported key from Codex mirrors; Codex invocation
policy belongs in `agents/openai.yaml`. Invocation policy remains separate from
installation tier, but repo-owned skills must express equivalent implicit or
explicit-only behavior for both hosts; `bun run check:skills` rejects drift.
Large skills should use progressive
disclosure instead of generated includes:

```text
skills/<name>/
  SKILL.md
  references/*.md
  templates/*.md
  scripts/*
```

`SKILL.md` should remain the compact entrypoint: trigger, route, invariants, and
which local reference to read next. Conditional detail belongs in one-level
`references/` files, deterministic mechanics in `scripts/`, and reusable output
shapes in `templates/`.

Multi-mode skills expose task-specific reference links directly in SKILL.md.
For example, test pruning reads the value guide without loading layout mechanics;
worktree ports load upstream publication steps only when publication is authorized;
history rewriting loads restoration instructions after approval of the commit map.
Critical permissions, ownership, and completion conditions stay in the entrypoint.
Short single-purpose skills remain self-contained. Avoid copying an old entrypoint
into another mandatory manual or adding an index hop before an existing reference.
`bun run check:skills` enforces the reachability half of that rule: every
`references/*.md` must be linked from its own `SKILL.md`. A redundant index hop
that is still linked passes the check and needs human review. Cited resource
paths resolve relative to the file that contains them, so a nested reference
cites a sibling as `sibling.md` and the skill root as `../templates/`.

Installation tiers and invocation policy are separate. This disclosure refactor
preserves both, including external skills and their upstream-owned content.

This source layout is intentionally separate from host install and discovery
layouts. `skills/` is the repo-owned source of truth; the sync pipeline projects
those skills into Claude Code, Codex, and shared agent install surfaces. Do not
change the repo source tree solely because a host discovers skills under
`.claude/skills`, `.codex/skills`, or `.agents/skills`.

The install surface is controlled by `scripts/default-skill-allowlist.txt`:

- Every entry declares `default`, `routed`, or `optional-install`. Default and
  routed entries install normally. Optional-install entries install only when
  named in `INTUITIVE_FLOW_OPTIONAL_INSTALL_SKILLS` for that update run.
- `root-skill` entries register repo-owned skills.
- `external-skill` entries also declare `all`, `claude-code`, or `codex`, then
  name the source label, GitHub repo, and exact skill.
- `gstack-skill` and `gsd-skill` entries register managed wrappers.
- The allowlist check fails if a root skill exists but is not listed, or if the
  allowlist lists a missing root skill. It also fails if prune-only `legacy-*`
  entries are added back to this install list.

Retired local artifacts are controlled by
`scripts/default-skill-prune-ledger.txt`:

- `legacy-skill` entries identify old repo-owned skill installs that the updater
  may prune.
- `legacy-command` entries identify old standalone Claude command files that
  the updater may prune.
- The skill checker rejects prune-ledger entries that collide with current
  root, external, GStack, or GSD install entries.

Tier and host fields are parser-enforced governance. Comments explain the
portfolio grouping but do not change install behavior.

During `scripts/update.sh`, the local sync writes
`~/.intuitive-flow/owned-root-skills.json` after a successful root-skill sync.
On later runs, it removes only install artifacts that were previously recorded
as Intuitive-owned but are no longer selected for installation, including
optional-install skills omitted from the next run. If the ownership state does not
exist yet, the updater seeds it after sync and does not infer ownership from
matching names. User-installed skills outside that owned state are preserved.

For each allowlisted repo-owned root skill, the Codex install directory is a
fresh mirror of `skills/<name>/` on every sync. The updater replaces the
installed skill contents before copying so deleted or renamed `references/`,
`templates/`, or `scripts/` resources cannot survive as stale installed files.
Shared repo-owned skill resources live under `skills/_shared/` and are not a
root skill. Root skills may link to those files with relative `_shared`
references when behavior is intentionally shared across skills. During local
sync, the updater mirrors `skills/_shared/` beside installed root skill
directories so sibling references such as `../_shared/references/*.md` remain
valid. The sync creates missing host skill roots on a fresh installation, but
skill installation never migrates or rewrites project files in target repos.

The scout-based planning skill is installed as `agent-planning-loop`. Retired
repo-owned skill names stay in the prune ledger so updater-owned stale installs
and generated command wrappers are pruned on later syncs.

External skill installs are explicit `external-skill` entries in the default
allowlist. The updater never installs an external source in broad `all` mode by
default. `bun run audit:skill-upstreams` is the read-only discovery path for
new upstream candidates: it reports skills outside the allowlist but does not
install them or edit the allowlist.

Trial community skills use the same explicit `external-skill` entries. Proven
review/audit routes may be routed; help, debt, and broad-mode wrappers remain
optional-install until real use justifies promotion.

External source cleanup uses the same ownership rule. After each successful
external install, the updater writes
`~/.intuitive-flow/external-skills-<label>.json`. Later runs remove only skills
that were previously recorded for that label but are no longer desired, across
the Claude Code, Codex, and shared agent skill install roots.

GSD setup remains upstream-owned. Intuitive Flow keeps one fixed four-skill
handoff slice: `gsd-ingest-docs`, `gsd-plan-phase`, `gsd-execute-phase`, and
`gsd-verify-work`. After installation, exposed GSD wrappers are pruned back to
this managed surface. The wrapper uses the full upstream source set during
installation because the upstream installer cannot compose this selected set,
then state sync removes unselected wrappers. Even at the current version,
missing selected skills trigger a reinstall so allowlist additions take effect.
The visible surface is the allowlist, not the upstream profile, and GSD has no
separate on-demand install tier in Flow.

GStack installation is upstream-owned but wrapped by this updater. After a
successful GStack setup, the wrapper records generated Codex `gstack-*` skills in
`~/.intuitive-flow/gstack-codex-skills.json` and Claude short-name wrappers in
`~/.intuitive-flow/gstack-claude-skills.json`. Desired GStack wrappers come from
the `gstack-skill` entries in the default allowlist. The updater prunes only
stale symlinks or `SKILL.md` wrappers that point into the managed GStack
checkout. It does not infer ownership from plain directory names or delete
unrelated user skills.

To add a public skill, create `skills/<name>/SKILL.md`, add it to the default
allowlist, update the live human docs that describe the public surface, refresh
any current skill audit that claims allowlist-wide coverage, and run `bun run
verify`. If the change is based on external agent-harness guidance, record the
source and distilled lesson in
`docs/human/agent-harness-references.md` before spreading the rule into skills.

## Update Pipeline Contract

`scripts/update.sh` is the orchestration entrypoint. Bash owns process control,
environment checks, task ordering, and parallel execution. Bun-run TypeScript
owns structured parsing, validation, and config rewrites where shell string
handling would be brittle.

The updater currently handles these phases:

- environment and running-Codex prechecks
- global CLI installation for Claude Code, Codex, and Pyright
- GSD installation for Claude and Codex
- host-native MCP fetch registration for Claude Code and Codex via `npx -y mcp-fetch-server@latest`
- Claude plugin installation
- Codex feature, status-line config, and merged hook config
- vendored gstack setup
- external skill installation from `scripts/default-skill-allowlist.txt`
- local command and root-skill sync

Task execution is centralized in `scripts/lib/task-runner.sh`. Individual phases
live under `scripts/tasks/`. TypeScript helpers and their tests live under
`scripts/lib/`.
Local workstation utilities that are not part of the updater contract live under
`scripts/dev/`.

`scripts/dev/paseo-keep-going.sh` is a local helper for unstable API periods. It
wraps `scripts/lib/paseo-keep-going.ts`, which polls `paseo ls`, inspects recent
`paseo logs` output for transient API/system errors, and uses `paseo send
--no-wait` to ask matching active sessions to continue. By default it only
inspects `running` and `error` agents created within the last 24 hours before
reading logs. State is kept under the user cache directory so the monitor can
suppress duplicate sends per agent, and recent log tails suppress sessions that
already contain the monitor's resume prompt.

The tmux setup merges lifecycle hooks into `~/.claude/settings.json` and
`~/.codex/hooks.json` via `scripts/lib/ensure-claude-hooks.ts` and
`scripts/lib/ensure-codex-hooks.ts`. Existing hook entries are preserved, and
rerunning setup does not add the same tmux command twice.

To add a new update phase, implement the phase in `scripts/tasks/`, source it
from `scripts/update.sh`, schedule it with the task runner, and document any new
external state or environment variables in the human docs.

## Local Git Hook Contract

Repo-owned Git hooks live under `.githooks/` and are enabled per checkout with:

```bash
bun run setup:hooks
```

The pre-commit hook runs `bun run check:skills`. This catches missing manifest
entries, stale generated include syntax, invalid frontmatter, broken local skill
resource references, reference files the entrypoint never links, default
allowlist drift, required workflow handoff marker drift, and GitHub Actions Bun
pin drift before commit without making every commit run the full TypeScript and
test proof.

## Proof Boundary

The basic local proof command is:

```bash
bun run verify
```

That validates repo-owned skill structure, default allowlist coverage, local
skill resource references and entrypoint reachability, required workflow handoff
markers, and Bun toolchain pin alignment, runs
ShellCheck error-level checks for Bash orchestration scripts, runs TypeScript
checking, and runs Bun tests. GitHub Actions mirrors the same proof in
`.github/workflows/verify.yml`, so broken skill allowlists, frontmatter, resource
references, required handoff markers, deprecated `skills-src/` files, or
CI/local Bun version drift fail CI.

At the moment, the test suite covers skill validation, managed portfolio
and prune-ledger parsing, managed install-state pruning, hook helpers, workflow
gates, delegation contracts, upstream skill audit output, and installer wrapper
calls that enforce managed state.

The repo-owned pre-commit hook repeats the skill structure check locally when
`core.hooksPath` points at `.githooks/`.

`scripts/update.sh` is intentionally not part of the default proof command
because it mutates global tool installations and user-level agent config.
