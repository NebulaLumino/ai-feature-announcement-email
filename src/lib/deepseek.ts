import OpenAI from "openai";
const deepseek = new OpenAI({ baseURL: "https://api.deepseek.com/v1", apiKey: process.env.DEEPSEEK_API_KEY });

export async function generateFeatureEmail(params: {
  featureName: string; whatItDoes: string; whyItMatters: string; howToUse: string; hasScreenshots: string;
}): Promise<string> {
  const prompt = `You are an expert email copywriter specializing in product marketing. Generate a feature announcement email for users:

**Feature Name:** ${params.featureName}
**What It Does:** ${params.whatItDoes}
**Why It Matters to Users:** ${params.whyItMatters}
**How to Use It:** ${params.howToUse}
**Screenshots/GIFs Available:** ${params.hasScreenshots}

Generate:
1. **Email Subject Line** — 5 variations, each under 60 characters
2. **Preview Text** — compelling 85-character preview text
3. **Feature Description** — 2-3 paragraph body, benefit-led, conversational tone
4. **Screenshot Placeholder** — clearly marked [SCREENSHOT: description] blocks
5. **Step-by-Step Usage Guide** — numbered steps to start using the feature
6. **"Share Feedback" CTA** — soft invitation to reply with thoughts
7. **Footer Compliance** — unsubscribe placeholder, company address

Format as clean markdown. Write as if from a product team that genuinely cares about the user's experience.`;

  const response = await deepseek.chat.completions.create({
    model: "deepseek-chat", messages: [{ role: "user", content: prompt }],
    temperature: 0.7, max_tokens: 2500,
  });
  return response.choices[0].message.content ?? "No output generated.";
}
