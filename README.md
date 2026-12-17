# Release control

**Infinity Rift**  ·  Moving a legacy application to containers

[Interactive demo](https://ethan-paulson-portfolio-infinityriftmetamultiverses-projects.vercel.app/projects/legacy-modernization) &nbsp; · &nbsp; [Walkthrough](https://ethan-paulson-portfolio-infinityriftmetamultiverses-projects.vercel.app/projects/legacy-modernization#v) &nbsp; · &nbsp; [Portfolio](https://ethan-paulson-portfolio-infinityriftmetamultiverses-projects.vercel.app)

![Canary error rate at the default setting](docs/preview.png)

Compare service errors with the rollback threshold.

## Try a decision

Set **Undo a release when errors pass** to **0.5%**, then **5%**. Follow **R-802** in the results.

| Setting | Decision | Reason |
|---|---|---|
| 0.5% | Undone, old version kept | 2.4% errors is over the 0.5% limit |
| 5% | Moved to 100% of traffic | 2.4% errors is within the 5% limit |

## Publication history

Published as a public recreation during the week of December 14, 2026. The commit history starts with this portfolio release. Recreated from a delivered client workflow. To respect client NDAs, original repositories, identities, operational records and credentials stay private.

This edition runs JavaScript rules on synthetic records. Model scores and third-party responses are fixtures. No client account or live integration is required.

## Run locally

Open [index.html](index.html) in a browser. Use Node.js 20 or later for the tests. No dependencies or API keys are required.

```sh
npm test
node -e "console.table(require('./rules.js').run())"
```

## Engineering guide

- [Architecture, workflow and integration boundaries](docs/architecture.md)
- [Input samples, outputs and parameter contract](docs/contract.md)
- [Verification matrix and release checklist](docs/verification.md)
- [Confidentiality and security](SECURITY.md) · [Contributing](CONTRIBUTING.md) · [Release history](CHANGELOG.md)

Built by [Ethan Paulson, MBA](https://www.linkedin.com/in/ethan-paulson-mba/) · [Infinity Rift](https://ethan-paulson-portfolio-infinityriftmetamultiverses-projects.vercel.app)
