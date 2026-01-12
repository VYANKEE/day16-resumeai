import OpenAI from 'openai';

export const config = {
  runtime: 'edge',
};

export default async function handler(req) {
  // Sirf POST request allow karenge
  if (req.method !== 'POST') {
    return new Response('Method Not Allowed', { status: 405 });
  }

  try {
    const { resumeText } = await req.json();

    const client = new OpenAI({
      apiKey: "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", // Teri Nvidia Key
      baseURL: "https://integrate.api.nvidia.com/v1",
    });

    const completion = await client.chat.completions.create({
      model: "meta/llama-3.1-405b-instruct",
      messages: [
        {
          role: "system",
          content: "You are an expert HR Manager. Analyze the resume text provided. Output strictly in Markdown format."
        },
        {
          role: "user",
          content: `
            Analyze this resume text:
            ${resumeText}

            Provide output in this format:
            ## 🎯 Executive Summary
            (2-3 sentences summary)

            ## ✅ Strengths
            * (Bullet point)
            * (Bullet point)

            ## ⚠️ Weaknesses
            * (Bullet point)
            * (Bullet point)

            ## 💡 Improvement Suggestions
            * (Advice)
          `
        }
      ],
      temperature: 0.2,
      top_p: 0.7,
      max_tokens: 1024,
    });

    // Result wapas frontend ko bhejo
    return new Response(JSON.stringify({ result: completion.choices[0]?.message?.content }), {
      headers: { 'Content-Type': 'application/json' },
    });

  } catch (error) {
    return new Response(JSON.stringify({ error: error.message }), { status: 500 });
  }
}