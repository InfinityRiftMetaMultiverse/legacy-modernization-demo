# Release control contract

[Overview](../README.md) · [Rules](../rules.js)

## Undo a release when errors pass

| Minimum | Default | Maximum | Step |
|---|---|---|---|
| 0.5% | 1% | 5% | 0.5 |

`run(limit)` evaluates the fixed batch in order and returns one result per record. Omitting the limit selects the default. `decide(item, limit, seen)` evaluates one fixture. Share one fresh object across an ordered batch for rules that track duplicates. Values outside the listed settings and arbitrary untrusted input are outside the contract.

## Input example

```json
{
  "id": "R-802",
  "in": "Reports service, 2.4% errors at 10% traffic",
  "e": 2.4,
  "b": 1
}
```

The stable ID joins the result to its source. The display text appears in the queue. The other fields are scenario-specific inputs used by the policy. See [all fixtures](../rules.js).

## Default result

```json
{
  "id": "R-802",
  "result": "done",
  "out": "Undone, old version kept",
  "why": "2.4% errors is over the 1% limit"
}
```

The status is `done` for a simulated action, `review` for human attention or `stop` when processing must halt for that record. The output describes the decision and the reason explains the rule.
