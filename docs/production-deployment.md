# Production deployment

Production is deployed to <https://www.jotacoura.app/> by the `deploy-to-production`
job in `.github/workflows/quality.yml`. Automatic Vercel Git deployments are
disabled for `master` in `vercel.json`. On a push to `master` that changes
`src/` or `vercel.json`, the job waits for both Playwright and Lighthouse to
pass, checks out that run's exact
`github.sha`, and builds and deploys the prebuilt production artifact with the
Vercel CLI. There is no Deploy Hook.

If an eligible run fails its checks or deployment, rerun the failed workflow
after correcting the cause. A later push that only changes unrelated files
does not retry the deployment. If newer deployment changes have reached
`master`, rerun the workflow for the latest eligible push instead.
Change detection fails closed if the previous push SHA cannot be fetched,
which can happen after a force push; restore access to that commit before
rerunning the workflow.

## Configure Vercel

1. In Vercel, configure `master` as the project's production branch.
2. Add these Vercel project credentials as GitHub Actions repository secrets
   (Repository **Settings → Secrets and variables → Actions**):
   - `VERCEL_TOKEN`
   - `VERCEL_ORG_ID`
   - `VERCEL_PROJECT_ID`

Use a dedicated, least-privilege Vercel token scoped to the production project
where Vercel supports that scope. The workflow exposes these credentials only
to the Vercel pull, build, and deploy steps; they are not available to the
package installation step.

The CLI pulls the production project settings, builds from the checked-out
commit, and deploys that exact prebuilt artifact to production. The build and
deployment are separate CLI steps: only a successful build proceeds to deploy.
As with any production deployment, a successful GitHub job means the CLI
completed successfully; it is not an independent runtime health check of the
site.

The job uses a shared GitHub Actions concurrency group without canceling an
active deployment, and checks immediately before building whether remote
`master` has newer changes to `src/` or `vercel.json`. A later documentation-only
or workflow-only push does not block deployment. This skips runs with newer
deployment changes at that check and
serializes deployment jobs to reduce the chance of an older deployment
overwriting a newer one. GitHub does not guarantee ordering among jobs waiting
for the same concurrency group, and `master` can advance after the check. In
that case, the already-authorized job still deploys its exact tested SHA, which
may now be older than the current branch head. A later deployment may then
deploy a newer tested SHA, but this workflow does not guarantee that ordering.
The concurrency group reduces overlap; it is not a perfect stale-deployment
prevention mechanism.
