/**
 * Prompt engineering for alt text generation.
 * The prompt is the secret sauce — this is where quality comes from.
 */

export interface ProductContext {
  product_name?: string;
  category?: string;
  review_text?: string;
  locale?: string;
}

export interface AltTextOptions {
  max_length?: number;
  style?: "descriptive" | "concise" | "seo";
  keywords?: string[];
  language?: string;
}

export function buildPrompt(
  context?: ProductContext,
  options?: AltTextOptions
): string {
  const maxLen = options?.max_length ?? 125;
  const style = options?.style ?? "descriptive";
  const lang = options?.language ?? "en";

  const parts: string[] = [
    "Generate alt text for this image following WCAG 2.2 accessibility guidelines.",
    `Maximum ${maxLen} characters.`,
    `Language: ${lang}.`,
  ];

  // Style guidance
  switch (style) {
    case "concise":
      parts.push("Be brief and factual. Focus on what the image shows.");
      break;
    case "seo":
      parts.push(
        "Write descriptive alt text optimized for search engines while remaining accessible."
      );
      if (options?.keywords?.length) {
        parts.push(
          `Naturally incorporate these keywords if relevant: ${options.keywords.join(", ")}.`
        );
      }
      break;
    case "descriptive":
    default:
      parts.push(
        "Describe the image clearly and naturally. Focus on what would be most useful for someone who cannot see the image."
      );
      break;
  }

  // Product context enrichment
  if (context?.product_name) {
    parts.push(`This image is related to the product: "${context.product_name}".`);
  }
  if (context?.category) {
    parts.push(`Product category: ${context.category}.`);
  }
  if (context?.review_text) {
    parts.push(
      `This is a customer review image. The review says: "${context.review_text.slice(0, 200)}".`
    );
  }

  parts.push(
    "Do NOT start with 'Image of' or 'Photo of' or 'Picture of'. Just describe what's shown.",
    "Return ONLY the alt text, nothing else."
  );

  return parts.join(" ");
}
