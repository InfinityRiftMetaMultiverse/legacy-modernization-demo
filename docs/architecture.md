# Release control architecture

[Overview](../README.md) · [Parameter contract](contract.md) · [Verification](verification.md)

## Workflow represented

One large application meant risky, late-night releases. It was split into services that release on their own, recover on their own and can be rolled back.

```mermaid
flowchart LR
  S0["Pick a service"] --> S1
  S1["Check the backup"] --> S2
  S2["Build and test"] --> S3
  S3["Send 10% of traffic"] --> S4
  S4["Compare errors"] --> S5
  S5["Finish or undo"]
```

## Executable boundary

[The rules module](../rules.js) defines the example records, the adjustable policy and the decision function. The browser reads the selected limit, constructs fresh per-run state, processes records in order and renders **canary error rate** alongside the decision queue. Node uses the same decision function. Review buttons update only the browser session. Reset or reload to return to the starting state.

## Design constraints

- No tested backup, no data move
- Errors decide the release, not opinions
- Billing always has a person

## Integration boundary

The broader architecture involves Kubernetes, Docker, Terraform, Argo CD, GitHub Actions, Prometheus. Those names describe the system context. They are not runtime dependencies of this example. The diagram shows business steps, including simulated stages. The repository contains no production adapters, secrets, model weights or customer records.

Before connecting a similar policy to live systems, validate incoming records against an explicit schema, authorize each action on the server, deduplicate retries and retain an audit trail with the policy version. Test failures in a staging account. Stop writes and restore the last verified policy if decisions diverge from reviewed examples.
