import { serve } from "@hono/node-server";
import { Hono } from "hono";
import { cors } from "hono/cors";
import { logger } from "hono/logger";
import { altTextRoute } from "./routes/alt-text.js";
import { healthRoute } from "./routes/health.js";

const app = new Hono().basePath("/v1");

// Middleware
app.use("*", logger());
app.use("*", cors());

// Routes
app.route("/", healthRoute);
app.route("/", altTextRoute);

// Root info
app.get("/", (c) => {
  return c.json({
    name: "alt-text-api",
    version: "0.1.0",
    docs: "https://github.com/louestrada20/alt-text-api",
    endpoints: {
      "POST /v1/alt-text": "Generate alt text for a single image",
      "POST /v1/alt-text/batch": "Coming soon",
      "GET /v1/health": "Health check",
    },
  });
});

const port = parseInt(process.env.PORT || "3789");

serve({ fetch: app.fetch, port }, () => {
  console.log(`🖼️  alt-text-api running on http://localhost:${port}`);
});
