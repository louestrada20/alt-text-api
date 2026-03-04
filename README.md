# alt-text-api

**AI-powered alt text generation for user-generated content.**

A microservice that accepts image URLs and returns WCAG-compliant alt text descriptions. Built for ecommerce platforms, review systems, and any app with user-uploaded images.

## Planned Features

- 🖼️ **Image → Alt Text** — Send an image URL, get a descriptive alt text back
- 🧠 **Multi-Provider AI** — Claude Haiku (primary), GPT-4.1-mini (fallback), self-hosted BLIP-2 (budget)
- ⚡ **Redis Cache** — Same image returns cached result instantly
- 📦 **Batch Processing** — Process up to 100 images async via webhook
- 🏪 **Shopify App** — One-click accessibility for product and review images
- 🌍 **130+ Languages** — Multilingual alt text generation
- 💰 **Pay Per Image** — Simple, transparent pricing

## API Preview

```bash
curl -X POST https://api.alt-text-api.dev/v1/alt-text \
  -H "Authorization: Bearer ak_xxxxx" \
  -d '{
    "image_url": "https://cdn.example.com/review-photo.jpg",
    "context": { "product_name": "Running Shoes", "category": "footwear" },
    "options": { "max_length": 125, "style": "descriptive" }
  }'
```

## Status

🚧 **In Planning** — Research complete, MVP roadmap defined.

See [research report](https://github.com/louestrada20/alt-text-api/blob/main/docs/research.md) for feasibility analysis.

---

Built by [Louis Estrada](https://github.com/louestrada20)
