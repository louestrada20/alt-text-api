/**
 * Provider router with automatic fallback.
 * Primary: Claude Haiku | Fallback: OpenAI (TODO)
 */

import { generateWithClaude, type AltTextResult } from "./claude.js";
import type { ProductContext, AltTextOptions } from "../utils/prompt.js";

export type { AltTextResult };

export async function generateAltText(
  imageUrl: string,
  context?: ProductContext,
  options?: AltTextOptions
): Promise<AltTextResult> {
  try {
    // Primary: Claude Haiku
    return await generateWithClaude(imageUrl, context, options);
  } catch (error) {
    console.error("Claude provider failed:", error);

    // TODO: Fallback to OpenAI GPT-4.1-mini
    // return await generateWithOpenAI(imageUrl, context, options);

    throw new Error(
      `All providers failed. Last error: ${error instanceof Error ? error.message : "unknown"}`
    );
  }
}
