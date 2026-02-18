// processors/filename.js

function clean(value = "") {
  return value
    .toString()
    .toUpperCase()
    .replace(/[^A-Z0-9]+/g, "_")
    .replace(/^_+|_+$/g, "");
}

function normalizeVersion(v) {
  if (!v) return "1";
  const match = v.toString().match(/\d+(\.\d+)?/);
  return match ? match[0].replace(".", "_") : "1";
}

function normalizeYear(y) {
  const match = y?.toString().match(/20\d{2}/);
  return match ? match[0] : "NA";
}

export function buildFilename(data = {}) {
  let company = clean(data.company || "UNKNOWN");
  let policyType = clean(data.policy_type || "GENERIC");
  const version = normalizeVersion(data.version);
  const year = normalizeYear(data.year);
  const docType = clean(data.document_type || "");

  // =====================
  // ADDON
  // =====================
  if (docType.includes("ADDON") || data.addon_name) {
    const addonName = clean(data.addon_name || "GENERIC");
    return `${company}_ADDON${addonName}FOR${policyType}_v${version}.pdf`;
  }

  // =====================
  // POLICY
  // =====================
  let subtype = clean(data.subtype || "");

  if (
    !subtype ||
    subtype === "POLICY" ||
    subtype === policyType
  ) {
    subtype = "";
  }

  return `${company}_${policyType}${subtype}v${version}_${year}.pdf`;
}
