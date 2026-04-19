import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";

function getClient() {
  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) throw new Error("Missing OPENAI_API_KEY environment variable");
  return new OpenAI({ apiKey, baseURL: "https://api.deepseek.com/v1" });
}

export async function POST(req: NextRequest) {
  try {
    const { partnerName, partnershipType, revenueShare, exclusivity, ipTerms, duration, termination, mutualBenefits } = await req.json();

    const prompt = `You are an expert business development analyst. Write a plain-language summary of a partnership agreement for non-legal stakeholders.

**Partner:** ${partnerName}
**Partnership Type:** ${partnershipType}
**Revenue Share:** ${revenueShare}
**Exclusivity:** ${exclusivity}
**IP Terms:** ${ipTerms}
**Duration:** ${duration}
**Termination:** ${termination}
**Mutual Benefits:** ${mutualBenefits}

Generate a summary with these sections:

1. **Partnership Overview** — What this partnership is, why it exists, and what it aims to achieve (2-3 sentences)
2. **Key Terms at a Glance** — Plain-language explanation of revenue share, exclusivity, and IP terms in a scannable format
3. **Mutual Obligations** — What each party commits to (scope, deliverables, timelines)
4. **IP & Confidentiality** — How intellectual property is handled, what data is shared, confidentiality commitments
5. **Duration & Termination** — How long the agreement lasts, how it can be ended, and what happens at termination
6. **Strategic Value** — Why this partnership matters for the business: market access, capabilities, competitive advantage

Tone: Clear, accessible, no legal jargon. Written for executives and product managers who need the gist.`;

    const client = getClient();
    const completion = await client.chat.completions.create({
      model: "deepseek-chat",
      messages: [
        { role: "system", content: "You are an expert business development and strategy analyst." },
        { role: "user", content: prompt },
      ],
      temperature: 0.7,
      max_tokens: 2000,
    });

    const result = completion.choices[0]?.message?.content || "No content generated.";
    return NextResponse.json({ result });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Internal server error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
