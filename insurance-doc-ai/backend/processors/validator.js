export function validate(data) {
  const required = ["company", "line_of_business", "category", "policy_type", "subtype"];

  if (data.document_type === "POLICY") {
    required.push("year");
  } else {
    required.push("addon_name");
  }

  return required.filter(f => !data[f]).map(f => f.toUpperCase());
}
