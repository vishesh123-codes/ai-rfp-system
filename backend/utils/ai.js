const OpenAI = require("openai");

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY
});

// Convert natural language RFP → structured JSON
async function parseRFP(description) {
  const prompt = `Turn this RFP description into structured JSON. Only return valid JSON.
  
  "${description}"`;

  const completion = await client.chat.completions.create({
    model: "gpt-4o-mini",
    messages: [{ role: "user", content: prompt }]
  });

  try {
    return JSON.parse(completion.choices[0].message.content);
  } catch (err) {
    return { error: "Failed to parse RFP into JSON", raw: completion.choices[0].message.content };
  }
}

// Compare proposals
async function evaluateProposals(proposals) {
  const prompt = `
  Evaluate these vendor proposals and recommend the best vendor.
  Return a human-readable explanation.

  ${JSON.stringify(proposals)}
  `;

  const completion = await client.chat.completions.create({
    model: "gpt-4o-mini",
    messages: [{ role: "user", content: prompt }]
  });

  return completion.choices[0].message.content;
}

module.exports = { parseRFP, evaluateProposals };
