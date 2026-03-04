/**
 * Simple API key authentication middleware.
 * Keys are stored in env for now — move to database later.
 */

import type { Context, Next } from "hono";

const getApiKeys = (): Set<string> => {
  const keys = process.env.API_KEYS?.split(",").map((k) => k.trim()) ?? [];
  return new Set(keys);
};

export async function authMiddleware(c: Context, next: Next) {
  const authHeader = c.req.header("Authorization");

  if (!authHeader?.startsWith("Bearer ")) {
    return c.json(
      { error: "Missing or invalid Authorization header. Use: Bearer <api_key>" },
      401
    );
  }

  const apiKey = authHeader.slice(7);
  const validKeys = getApiKeys();

  if (!validKeys.has(apiKey)) {
    return c.json({ error: "Invalid API key" }, 403);
  }

  // Attach key to context for usage tracking
  c.set("apiKey", apiKey);
  await next();
}
