# Project memory

## Product intent & audience

- Next.js Shilajit supplement website (resin + gummies) targeting the US market
- Health-conscious consumers; benefits framed for both men and women
- Key selling points: pure, gold grade, sun-dried, third-party lab-tested (COA), fulvic acid, 85+ trace minerals
- SEO is a primary driver — high-intent US keyword integration without stuffing

## Brand personality & voice

- Premium, trustworthy, science-meets-Ayurvedic tone
- Naturally weaves ingredient/benefit terms into marketing copy without keyword stuffing

## Visual design & UX direction

- Tailwind-based design system; existing sections: Hero, Product Features, Ritual, Source, Reviews, FAQ
- Collapsible FAQ accordion pattern near bottom of landing page
- Layout, colors, and animations are considered stable — must not be altered by content/SEO changes

## Decisions, constraints & rationale

- Title kept under 60 chars; meta description under 160 chars
- `<html lang="en-US">`; Open Graph + Twitter Card tags mirror meta copy
- Single `<h1>` per page (in Hero); strict H2/H3 hierarchy elsewhere
- `FAQPage` and `Product` JSON-LD injected in `<head>` for rich snippets
- All product/lifestyle images have keyword-rich alt attributes
- Customer-facing sourcing copy shifted from "Altai/Siberian" to "Himalayan" to match target keywords — flagged as potential accuracy issue
- Product variants: 50g / 100g in USD; aggregate rating 4.9★ used in Product schema

## Open questions & assumptions

- True sourcing origin unresolved: if product is genuinely Altai-sourced, Himalayan wording needs reconciliation for compliance/accuracy
- No explicit `.bolt/prompt` authoritative instructions exist yet
- Assumed existing reviews/ratings data is accurate for schema use