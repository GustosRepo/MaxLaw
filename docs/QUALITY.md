# MaxLaw release checks

Use Node 22.20.0 and npm 10. Run from a trusted checkout on Apple Silicon macOS or Linux x64 with internet access. Keep port 3100 free.

| Event | Command | Coverage |
| --- | --- | --- |
| Branch push without an open PR to main | `npm run verify:quick` | Gitleaks snapshot scan, production dependency audit, clean install, mocked contact handler tests, ESLint and TypeScript |
| Pull request to main, including drafts | `npm run verify` | Quick checks plus production build, SEO and HTTP checks, desktop and mobile Chromium tests and axe accessibility checks |
| Push to main, manual dispatch or Monday at 14:37 UTC | `npm run verify` | Full checks on the selected revision |

Feature pushes run quick checks even when a PR is open. Full workflows also run the site review on port 4187. Only the pull request job reports **MaxLaw verification**. The Monday run is staggered 20 minutes after Reboot.

## Reviewing results

Read the Actions logs. The maxlaw-quality artifact retains the stage summary and available site review results for five days. Locally, open the printed quality-report/run.* directory. It contains summary.md, base.txt, stage logs and, when available, browser/index.html. Review logs before sharing. A failed or skipped stage provides no evidence that the release is ready.

The verifier copies tracked and nonignored files into a temporary directory, excluding .env files. It clears inherited service credentials, sets a dummy reCAPTCHA site key and uses mocked SMTP and browser integrations. It requires no production secrets. It does not isolate network access. Gitleaks checks current files only. High or critical production dependency advisories and audit errors fail verification.

## Rollout and release

1. Push the CI branch and open a draft PR to main. Review any Vercel preview separately. Confirm the PR job ran against the current merge revision. Review failures, including any existing accessibility findings, before merging.
2. After the first run, configure main to require up-to-date pull requests and **MaxLaw verification** from GitHub Actions, including administrators. Match the solo workflow with zero required peer approvals and block force pushes and deletion.
3. Keep release approval with Gus. Check keyboard navigation, focus, screen reader behavior, consent and mobile forms manually. Confirm reviewed articles match Corrina’s approved text. Test actual delivery separately in authorized staging using synthetic data.
4. Record the revision, approval, open issues and prior working deployment. Verify production URLs, redirects, canonicals and contact flow after release. Restore the prior working deployment if needed.

This workflow has read-only repository permissions and no deployment step. Main checks run after merge. Verify Vercel production settings separately. Never promote the temporary test build.
