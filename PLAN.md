# GitHub Actions: 4-Hour Hands-On Plan

**Level:** knows Git/GitHub, new to Actions. **Stack:** Python (simple `app.py`, `unittest`, `build.py`; wherever the plan says `npm`/Jest/Node, use `python -m unittest`, `setup-python` and `pip`). **Setup:** free public repo, with no cloud accounts. Deploys go to GitHub Pages and GHCR.

**Rule:** each module is about 10 min of reading and about 20 min of doing. Commit and push every workflow, then watch it run in the **Actions** tab.

## Prep (before the clock starts, 10 min)
- [ ] Create a public repo `actions-lab`.
- [ ] Run `npm init -y`.
- [ ] Add a tiny app `src/sum.js` and a Jest test.
- [ ] Add `eslint` and the scripts `lint`, `test` and `build`.
- [ ] Install the VS Code GitHub Actions extension (optional).
- [ ] Install `act` for local runs (optional).

## Timeline

| Time | Module | Hands-on exercise |
|---|---|---|
| 0:00-0:20 | 1. Core concepts | Learn workflow, event, job, step, runner, action. Create `.github/workflows/hello.yml` triggered by `push` that echoes the context. Read the logs. |
| 0:20-0:50 | 2. Triggers | Add `pull_request`, `workflow_dispatch` (with inputs), `schedule` (cron), `push` with `branches` and `paths` filters, and `workflow_run`. Trigger each one. |
| 0:50-1:20 | 3. CI pipeline | Use `actions/checkout`, `setup-node`, `npm ci`, lint and test. Add **dependency caching** (`cache: npm`). Upload the coverage report with `upload-artifact`. |
| 1:20-1:50 | 4. Jobs, matrix and expressions | Matrix over Node 18, 20 and 22 and over OS (`ubuntu`, `windows`). Use `needs`, `if:`, `fail-fast`, `continue-on-error`, `concurrency` and `timeout-minutes`. Share files between jobs with artifacts. Use `outputs` and `$GITHUB_OUTPUT`. |
| 1:50-2:00 | Break | |
| 2:00-2:30 | 5. Secrets, variables, environments | Add a repo secret and a variable. Create `staging` and `production` **environments** with a required reviewer and an environment secret. Set `permissions:` to least privilege. Learn the `GITHUB_TOKEN` and `env` scopes. |
| 2:30-3:00 | 6. Deployment (CD) | Build the site or app and deploy to **GitHub Pages** (`upload-pages-artifact` and `deploy-pages`). Gate production on approval. Add a manual rollback via `workflow_dispatch`. |
| 3:00-3:30 | 7. Reusable and custom actions | Write a **reusable workflow** (`workflow_call` with inputs and secrets) and call it from another. Write a **composite action**. Skim the JavaScript and Docker action types. |
| 3:30-3:50 | 8. Packaging and automation | Build and push a Docker image to **GHCR** with `docker/build-push-action`. Add a release workflow on tags (`v*`) with `gh release create`. Add a **labeler** or stale-issue bot. Configure **Dependabot** for the `github-actions` and `npm` ecosystems. |
| 3:50-4:00 | 9. Security, debugging and wrap-up | Pin actions to a SHA. Learn how OIDC works (read-only, since there's no cloud account). Enable `ACTIONS_STEP_DEBUG` and re-run with debug logging. Skim self-hosted runners and billing limits. |

## Exercise Details

### M1: hello.yml
```yaml
name: Hello
on: push
jobs:
  hello:
    runs-on: ubuntu-latest
    steps:
      - run: echo "Hi ${{ github.actor }} on ${{ github.ref }}"
```
**Check:** you can find the run, the job and the step logs. Explain what `runs-on` does.

### M2: triggers
- `workflow_dispatch` with a `choice` input.
- `schedule: '*/15 * * * *'`. Remove it afterwards.
- `paths: ['src/**']`. Prove that a docs-only commit doesn't trigger it.

### M3: CI
- Required steps: checkout, setup-node with a cache, `npm ci`, lint, test, upload the artifact.
- **Check:** a second run restores the cache (look for "Cache restored").
- Add a branch protection rule that requires the CI check before merging a PR.

### M4: matrix and flow control
- Use a 3x2 matrix with one `exclude` and one `include`.
- Run a `build` job, then a `test` job that needs it.
- Add `if: failure()` to a notification step.
- Add `concurrency: {group: ci-${{ github.ref }}, cancel-in-progress: true}`. Push twice quickly and see the first run cancelled.

### M5: secrets and environments
- Print a secret and confirm it is masked (`***`).
- Show that PRs from forks don't get secrets.
- Set `permissions: contents: read` at the top of the workflow.

### M6: deploy
- Pages deploy job with `environment: production`. The run waits for your approval.

### M7: reuse
- `.github/workflows/ci-reusable.yml` (`on: workflow_call`).
- `.github/actions/setup-project/action.yml` (`using: composite`).
- Call both from a new workflow.

### M8: Docker and release
- Log in to GHCR with `GITHUB_TOKEN` (needs `packages: write`).
- Tag `v1.0.0`, push it and confirm the release and image appear.

### M9: hardening
- Replace `actions/checkout@v4` with the full commit SHA.
- Re-run a failed job with debug logging.

## Coverage Checklist
- [ ] Workflow syntax, events, filters, manual and scheduled triggers
- [ ] Jobs, steps, runners, expressions and contexts
- [ ] Matrix, needs, outputs, conditionals, concurrency
- [ ] Caching and artifacts
- [ ] Secrets, variables, environments, approvals, permissions
- [ ] Reusable workflows, composite actions, action types
- [ ] CD to Pages, Docker to GHCR, releases
- [ ] Dependabot, labeler, branch protection
- [ ] Security (SHA pinning, OIDC concept, fork rules), debugging, `act`
- [ ] Self-hosted runners, service containers and billing (read-only)

## Stretch Goals (if time remains)
- Postgres service container for integration tests.
- A job summary (`$GITHUB_STEP_SUMMARY`) and annotations.
- Path-based monorepo workflows.
- CodeQL code scanning.
