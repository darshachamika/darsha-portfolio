# Darsha Chamika portfolio

Use Node.js 22 and npm. Install with `npm ci`, then run `npm run dev` and open http://localhost:3000.

## Verify the static site

Run `GITHUB_PAGES=true npm run build -- --webpack` followed by `node scripts/verify-export.mjs`. The check expects the custom domain at the root. It checks navigation targets, contribution counts, case links, canonical URLs and source links in the generated markup. Check mobile navigation, the skills selector and architecture controls in a browser after changing layouts.

## Update content

- Edit src/content.ts for the profile, skills and project descriptions. Projects with a study generate /work/{slug}/ pages.
- Edit src/Evidence.tsx for architecture paths, safeguards, commit links and verification results. Match each record to the project ID. Verify the linked diff before attributing work.
- Store fonts, project artwork and the public CV in public/assets.

## Reproduce the local checks

Use separate checkouts of the linked projects at the specified revisions. These checks run locally with no live orders, model calls or production database.

- Zara AI at `9f1102c3786b227f76317dd7b3542aeadcf4908b` — from backend run `python -m unittest test_guards`. One test includes ten concurrent reservation attempts for the same key.
- OpsFlow AI at `5b628343df5587397e2b91502f5bf21e39cb8dfa` — from backend run `python -m pytest -q tests/unit/test_impact.py` with pytest installed. These 17 cases cover shortage calculations and input validation.
- LUMA at `5e2f8462fee0df2a752e29bf6a760043510e781c` — from the portfolio run `node scripts/check-inventory.mjs /path/to/textile-store`. Five simulated inventory cases include an intentional database outage. The final warning is expected.

The remaining links point to test implementations. No coverage, prediction accuracy or production throughput is inferred from these checks.
