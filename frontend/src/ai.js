import OpenAI from "openai";

const client = new OpenAI({
  baseURL: "https://openrouter.ai/api/v1",
  apiKey: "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",
  dangerouslyAllowBrowser: true,
});

export async function askAI(prompt) {

  const completion = await client.chat.completions.create({
    model: "openai/gpt-oss-20b:free",
    messages: [
      {
        role: "user",
        content: prompt,
      },
    ],
  });

  return completion.choices[0].message.content;
}