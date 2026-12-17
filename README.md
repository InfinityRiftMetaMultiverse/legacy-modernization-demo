# Moving a legacy application to containers

One large application meant risky, late-night releases. It was split into services that release on their own, recover on their own and can be rolled back.

**What it changes:** Software gets updated without stopping the workday.

**[Run it or watch the walkthrough](https://ethan-paulson-portfolio-infinityriftmetamultiverses-projects.vercel.app/projects/legacy-modernization)** · [All projects](https://ethan-paulson-portfolio-infinityriftmetamultiverses-projects.vercel.app)

## What this repo is

A recreation of a project I delivered to a client. The code and data here were written for this demo. The client is not named, and none of their code or data is included.

- **Real here:** the decision rules in `rules.js`, the tests, and the page that runs them.
- **Simulated here:** the cloud services, the AI model scores and all the data. Nothing is sent anywhere.

## How it works

```mermaid
flowchart LR
  S0["Pick a service"] --> S1
  S1["Check the backup"] --> S2
  S2["Build and test"] --> S3
  S3["Send 10% of traffic"] --> S4
  S4["Compare errors"] --> S5
  S5["Finish or undo"]
  S5 --> D{Decision}
  D --> Done
  D --> Person["Needs a person"]
  D --> Stopped
```

Every item ends in one of three ways: done, needs a person, or stopped. Each decision comes with a reason.

## Sample results

With "Undo a release when errors pass" set to 1%:

| Item | Input | Result | What happens | Why |
|---|---|---|---|---|
| R-801 | Login service, 0.2% errors at 10% traffic | Done | Moved to 100% of traffic | 0.2% errors is under the 1% limit |
| R-802 | Reports service, 2.4% errors at 10% traffic | Done | Undone, old version kept | 2.4% errors is over the 1% limit |
| R-803 | Orders database move, no tested backup | Stopped | Move not started | No data move without a restore that has been tested |
| R-804 | Billing service, 0.4% errors | Needs a person | Ready, waiting for the owner | Billing releases need a person even when healthy |
| R-805 | Email service stopped responding | Done | Restarted by its health check | No one was paged |

Move the slider on the page and the results change.

## Rules it never breaks

- No tested backup, no data move
- Errors decide the release, not opinions
- Billing always has a person

## Run it

```bash
npm test      # checks every decision, needs Node 20 or newer, nothing to install
npm start     # opens the page on a local server
```

You can also open `index.html` directly.

## Files

| File | What it holds |
|---|---|
| `rules.js` | Sample data and the `decide` function |
| `rules.test.js` | One test per decision, plus one for the slider |
| `index.html` | The interactive page |

## In production

The full version used Kubernetes, Docker, Terraform, Argo CD, GitHub Actions, Prometheus. The rules sit between the AI step and any action, so the model suggests and plain code decides.

---

Ethan Paulson · [Portfolio](https://ethan-paulson-portfolio-infinityriftmetamultiverses-projects.vercel.app) · [LinkedIn](https://www.linkedin.com/in/ethan-paulson-mba/) · ethan@infinityrift.com
