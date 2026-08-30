# Deployment — FundGraph Marketing Homepage

## Pipeline

Deferred by scope: PRODUCT.md excludes deployment from this pass. The site is deployment-ready as-is — website/ is a dependency-free static folder with no build step, servable locally with any static server and deployable later by pointing any static host (Cloudflare Pages, Netlify, S3, nginx) at the folder.

## Observability

None yet; no analytics or error reporting is wired in by design. Add when a host and a privacy stance are chosen.

## Rollback

Git revert of the website/ folder once committed; static hosting means a rollback is redeploying the previous folder contents.

## Health check

Local: serve website/ and GET / returns 200 with the full page; verified during QA on localhost:4173. Production health check to be defined with the host.
