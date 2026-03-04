/**
 * POST /v1/alt-text — Generate alt text for a single image.
 */

import { Hono } from "hono";
import { z } from "zod";
import { authMiddleware } from "../middleware/auth.js";
import { generateAltText } from "../providers/index.js";

const altTextRoute = new Hono();

// Request validation schema
const AltTextRequest = z.object({
  image_url: z.string().url("Must be a valid URL"),
  context: z
    .object({
      product_name: z.string().optional(),
      category: z.string().optional(),
      review_text: z.string().max(1000).optional(),
      locale: z.string().optional(),
    })
    .optional(),
  options: z
    .object({
      max_length: z.number().min(20).max(500).default(125),
      style: z.enum(["descriptive", "concise", "seo"]).default("descriptive"),
      keywords: z.array(z.string()).max(10).optional(),
      language: z.string().default("en"),
    })
    .optional(),
});

altTextRoute.post("/alt-text", authMiddleware, async (c) => {
  // Parse and validate request
  const body = await c.req.json().catch(() => null);
  if (!body) {
    return c.json({ error: "Invalid JSON body" }, 400);
  }

  const parsed = AltTextRequest.safeParse(body);
  if (!parsed.success) {
    return c.json(
      {
        error: "Validation failed",
        details: parsed.error.issues.map((i) => ({
          field: i.path.join("."),
          message: i.message,
        })),
      },
      400
    );
  }

  const { image_url, context, options } = parsed.data;

  try {
    // TODO: Check Redis cache first
    // const cached = await cache.get(image_url);
    // if (cached) return c.json({ ...cached, cached: true });

    // Generate alt text
    const result = await generateAltText(image_url, context, options);

    // TODO: Cache the result
    // await cache.set(image_url, result);

    // TODO: Track usage for billing
    // await trackUsage(c.get("apiKey"), image_url);

    return c.json({
      ...result,
      cached: false,
    });
  } catch (error) {
    console.error("Alt text generation failed:", error);
    return c.json(
      {
        error: "Failed to generate alt text",
        message: error instanceof Error ? error.message : "Unknown error",
      },
      500
    );
  }
});

export { altTextRoute };
