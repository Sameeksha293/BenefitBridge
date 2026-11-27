import test from "node:test";
import assert from "node:assert/strict";
import { evaluateRule } from "../eligibility.js";

const scheme = (eligibility, dataStatus = "verified") => ({
  dataStatus,
  eligibility,
  officialUrl: "https://example.gov.in/"
});

test("AND mandatory rules reject a known failed requirement", () => {
  const result = evaluateRule(scheme({
    operator: "AND",
    mandatory: [
      { field: "state", operator: "equals", value: "Karnataka" },
      { field: "age", operator: "gte", value: 18 }
    ]
  }), { state: "Kerala", age: 24 });
  assert.equal(result.statusKey, "doesNotMatch");
});

test("OR mandatory rules match when one documented alternative passes", () => {
  const result = evaluateRule(scheme({
    operator: "OR",
    mandatory: [
      { field: "occupation", operator: "equals", value: "farmer" },
      { field: "occupation", operator: "equals", value: "student" }
    ]
  }), { occupation: "student" });
  assert.equal(result.statusKey, "potential");
});

test("missing required profile values request verification rather than failing", () => {
  const result = evaluateRule(scheme({
    mandatory: [{ field: "income", operator: "lte", value: 5 }]
  }), {});
  assert.equal(result.statusKey, "needsVerification");
  assert.match(result.reason, /income was not provided/);
});

test("a known mandatory mismatch does not become a definitive decision for demo data", () => {
  const result = evaluateRule(scheme({
    mandatory: [{ field: "state", operator: "equals", value: "Karnataka" }]
  }, "demo"), { state: "Kerala" });
  assert.equal(result.statusKey, "needsVerification");
  assert.match(result.reason, /unverified/i);
});

test("optional unknown information requests verification without treating optional failure as exclusion", () => {
  const rule = { mandatory: [{ field: "state", operator: "equals", value: "Karnataka" }], optional: [{ field: "income", operator: "lte", value: 5 }] };
  assert.equal(evaluateRule(scheme(rule), { state: "Karnataka", income: 8 }).statusKey, "potential");
  assert.equal(evaluateRule(scheme(rule), { state: "Karnataka" }).statusKey, "needsVerification");
});

test("an applicable exception supplies its own result", () => {
  const result = evaluateRule(scheme({
    mandatory: [{ field: "age", operator: "gte", value: 18 }],
    exceptions: [{
      operator: "AND",
      conditions: [{ field: "age", operator: "equals", value: 17 }],
      result: "potential",
      explanation: "The documented exception applies."
    }]
  }), { age: 17 });
  assert.equal(result.statusKey, "potential");
  assert.match(result.reason, /exception applies/);
});

test("empty or unsupported rule sets need verification", () => {
  assert.equal(evaluateRule(scheme({ mandatory: [] }), {}).statusKey, "needsVerification");
  assert.equal(evaluateRule(scheme({
    mandatory: [{ field: "age", operator: "approximately", value: 18 }]
  }), { age: 18 }).statusKey, "needsVerification");
});
