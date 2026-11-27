function evaluateCondition(condition, profile) {
  const actual = profile[condition.field];
  if (actual === undefined || actual === null || actual === "") {
    return { result: "unknown", message: `${condition.field} was not provided.` };
  }

  const expected = condition.value;
  let matches;
  if (condition.operator === "equals") matches = actual === expected;
  else if (condition.operator === "in") matches = Array.isArray(expected) && expected.includes(actual);
  else if (condition.operator === "gte") matches = Number(actual) >= Number(expected);
  else if (condition.operator === "lte") matches = Number(actual) <= Number(expected);
  else if (condition.operator === "not") matches = actual !== expected;
  else return { result: "unknown", message: "An unsupported rule needs verification." };

  return {
    result: matches ? "pass" : "fail",
    message: condition.explanation || `${condition.field} ${matches ? "meets" : "does not meet"} this listed condition.`
  };
}

function isExceptionMatch(exception, profile) {
  const results = (exception.conditions || []).map(condition => evaluateCondition(condition, profile));
  const applies = exception.operator === "OR"
    ? results.some(result => result.result === "pass")
    : results.length > 0 && results.every(result => result.result === "pass");
  return { applies, hasUnknown: results.some(result => result.result === "unknown"), results };
}

export function evaluateRule(scheme, profile = {}) {
  const rule = scheme.eligibility || {};
  for (const exception of rule.exceptions || []) {
    const evaluated = isExceptionMatch(exception, profile);
    if (evaluated.applies) {
      const requestedStatus = ["potential", "needsVerification", "doesNotMatch"].includes(exception.result)
        ? exception.result
        : "needsVerification";
      return {
        statusKey: scheme.dataStatus === "verified" ? requestedStatus : "needsVerification",
        reason: `${exception.explanation || "An exception applies."} ${scheme.dataStatus === "verified" ? "" : "The listing is unverified, so confirm this exception with the official source."}`.trim()
      };
    }
    if (evaluated.hasUnknown) {
      return {
        statusKey: "needsVerification",
        reason: `An exception may apply, but some required information is missing. ${evaluated.results.filter(result => result.result === "unknown").map(result => result.message).join(" ")}`
      };
    }
  }

  const mandatory = (rule.mandatory || []).map(condition => evaluateCondition(condition, profile));
  const optional = (rule.optional || []).map(condition => evaluateCondition(condition, profile));
  if (!mandatory.length && !optional.length) {
    return { statusKey: "needsVerification", reason: "No structured, verified eligibility rules are available for this listing." };
  }

  const operator = rule.operator === "OR" ? "OR" : "AND";
  const mandatoryFail = operator === "OR" && mandatory.length
    ? mandatory.every(result => result.result === "fail")
    : mandatory.some(result => result.result === "fail");
  const mandatoryUnknown = !mandatoryFail && (operator === "OR" && mandatory.length
    ? mandatory.some(result => result.result === "unknown") && !mandatory.some(result => result.result === "pass")
    : mandatory.some(result => result.result === "unknown"));
  const optionalUnknown = optional.some(result => result.result === "unknown");
  const result = mandatoryFail ? "doesNotMatch" : (mandatoryUnknown || optionalUnknown ? "needsVerification" : "potential");
  const reasons = [...mandatory, ...optional].map(condition => condition.message).filter(Boolean);

  if (scheme.dataStatus !== "verified") {
    return {
      statusKey: "needsVerification",
      reason: `${reasons.join(" ")} Scheme information is unverified; confirm all rules with the official source.`.trim()
    };
  }
  return { statusKey: result, reason: reasons.join(" ") || "No confirmed rule result." };
}
