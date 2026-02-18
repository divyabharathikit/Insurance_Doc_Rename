import OpenAI from "openai";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY
});

export async function callLLM(documentText) {
  const prompt = `
You are an Insurance Document Processing AI.

Read the insurance PDF wording and extract ONLY what is EXPLICITLY mentioned.

STRICT RULES:
- Do NOT guess
- Do NOT infer
- Do NOT leave company empty if company name is written anywhere
- Use EXACT wording from document
- Output ONLY JSON (no text, no markdown)

POLICY FILENAME RULE:
<COMPANY>_<POLICYTYPE><SUBTYPE>_v<VERSION>_<YEAR>.pdf

ADDON FILENAME RULE:
<COMPANY>_ADDON<ADDON_NAME>FOR<POLICYTYPE>_v<VERSION>.pdf

JSON SCHEMA (EXACT KEYS):
{
  "document_type": "POLICY | ADDON",
  "company": "",
  "policy_type": "",
  "subtype": "POLICY",
  "addon_name": "",
  "version": "1",
  "year": ""
}

DOCUMENT TEXT:
${documentText}
`;

  const res = await openai.chat.completions.create({
    model: "gpt-4.1-mini",
    temperature: 0,
    messages: [{ role: "user", content: prompt }]
  });

  const content = res.choices[0].message.content;

  // Extract pure JSON safely
  const match = content.match(/\{[\s\S]*\}/);
  if (!match) {
    throw new Error("LLM did not return JSON");
  }

  return match[0];
}
