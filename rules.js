// Moving a legacy application to containers
// The decision rules and invented sample data for this demo. No real customer data.
// decide(item, limit, seen) returns what happens to one item and why.
//   item  = one entry from samples
//   limit = the value of the slider on the page
//   seen  = an object kept for one run, used to spot repeats

const money = (n) => "$" + Math.round(n).toLocaleString("en-US");
const done = (out, why) => ({ result: "done", out, why });
const review = (out, why) => ({ result: "review", out, why });
const stop = (out, why) => ({ result: "stop", out, why });

const project = {
  title: "Moving a legacy application to containers",
  technology: "Kubernetes",
  steps: [
    "Pick a service",
    "Check the backup",
    "Build and test",
    "Send 10% of traffic",
    "Compare errors",
    "Finish or undo",
  ],
  setting: {
    label: "Undo a release when errors pass",
    min: 0.5,
    max: 5,
    step: 0.5,
    value: 1,
    unit: "%",
  },
};

const samples = [
  { id: "R-801", in: "Login service, 0.2% errors at 10% traffic", e: 0.2, b: 1 },
  { id: "R-802", in: "Reports service, 2.4% errors at 10% traffic", e: 2.4, b: 1 },
  { id: "R-803", in: "Orders database move, no tested backup", b: 0 },
  { id: "R-804", in: "Billing service, 0.4% errors", e: 0.4, b: 1, pay: 1 },
  { id: "R-805", in: "Email service stopped responding", heal: 1 },
];

const decide = (r, k) =>
  r.heal
    ? done("Restarted by its health check", "No one was paged")
    : !r.b
      ? stop("Move not started", "No data move without a restore that has been tested")
      : r.e > k
        ? done("Undone, old version kept", r.e + "% errors is over the " + k + "% limit")
        : r.pay
          ? review(
              "Ready, waiting for the owner",
              "Billing releases need a person even when healthy",
            )
          : done("Moved to 100% of traffic", r.e + "% errors is within the " + k + "% limit");

const run = (limit = project.setting.value) => {
  const seen = {};
  return samples.map((item) => ({ id: item.id, ...decide(item, limit, seen) }));
};

if (typeof module !== "undefined") module.exports = { project, samples, decide, run };
