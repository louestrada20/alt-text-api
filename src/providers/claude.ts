/**
 * Claude Haiku vision provider — primary alt text generator.
 * Best cost/quality ratio at ~$0.001/image.
 */

import Anthropic from "@anthropic-ai/sdk";
import { buildPrompt, type ProductContext, type AltTextOptions } from "../utils/prompt.js";

let client: Anthropic | null = null;

function getClient(): Anthropic {
  if (!client) {
    const apiKey = process.env.ANTHROPIC_API_KEY;
    if (!apiKey) throw new Error("ANTHROPIC_API_KEY not configured");
    client = new Anthropic({ apiKey });
  }
  return client;
}

export interface AltTextResult {
  alt_text: string;
  confidence: number;
  model: string;
  processing_time_ms: number;
}

export async function generateWithClaude(
  imageUrl: string,
  context?: ProductContext,
  options?: AltTextOptions
): Promise<AltTextResult> {
  const start = Date.now();
  const prompt = buildPrompt(context, options);
  const maxLen = options?.max_length ?? 125;

  const response = await getClient().messages.create({
    model: "claude-haiku-4-20250414",
    max_tokens: 200,
    messages: [
      {
        role: "user",
        content: [
          {
            type: "image",
            source: { type: "url", url: imageUrl },
          },
          {
            type: "text",
            text: prompt,
          },
        ],
      },
    ],
  });

  const rawText =
    response.content[0].type === "text" ? response.content[0].text : "";

  // Enforce max length — trim at last complete word
  let altText = rawText.trim();
  if (altText.length > maxLen) {
    altText = altText.slice(0, maxLen).replace(/\s+\S*$/, "").trim();
  }

  return {
    alt_text: altText,
    confidence: 0.85, // TODO: implement confidence scoring
    model: "claude-haiku-4",
    processing_time_ms: Date.now() - start,
  };
}
