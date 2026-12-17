# Release control verification

[Overview](../README.md) · [Example assertions](../rules.test.js) · [Range checks](../contract.test.js)

Run `npm test` using Node.js 20 or newer. The examples assert the expected decisions. The contract suite sweeps the supported range and verifies ordering, valid statuses, explanations and repeatability.

## Expected decisions

| Record | Input | 0.5% | 1% | 5% |
|---|---|---|---|---|
| R-801 | Login service, 0.2% errors at 10% traffic | done | done | done |
| R-802 | Reports service, 2.4% errors at 10% traffic | done | done | done |
| R-803 | Orders database move, no tested backup | stop | stop | stop |
| R-804 | Billing service, 0.4% errors | review | review | review |
| R-805 | Email service stopped responding | done | done | done |

## Manual release check

1. Open the page at a phone width and a desktop width. Confirm the **canary error rate** panel fits.
2. Set **Undo a release when errors pass** to **5%**. Confirm **R-802** shows “Moved to 100% of traffic”.
3. Run again. Verify the same records appear in the same order. Review a flagged record if present and confirm the activity log updates.
4. Reset to **1%**. Compare the default decisions above. Check the page with keyboard controls and reduced motion.

If the graph is missing, confirm the JS and CSS files were copied alongside the HTML. If outcomes differ, check the limit and input order before changing an assertion. No test here certifies a live service or model.

## Featured comparison

Allow a reports release with a 2.4% error rate. Apply each setting, then compare the highlighted R-802 record with its corresponding card. Reset the batch before performing the next check.
