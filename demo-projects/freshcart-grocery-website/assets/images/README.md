# Local images

FreshCart uses live product photography from the Unsplash CDN, so this folder is
intentionally empty.

Every image URL follows this pattern:

```
https://images.unsplash.com/photo-<id>?auto=format&fit=crop&w=<width>&q=80
```

If a remote image fails to load, `products.ts` swaps it for a branded inline SVG
placeholder (`FC_FALLBACK_IMAGE`) so the grid never shows a broken-image icon.

## Switching to self-hosted assets

1. Download the images you want into this folder (e.g. `tomatoes.jpg`).
2. Update the `img` field of each seed in `assets/ts/products.ts` — replace the
   `IMG("photo-…", 600)` call with a plain path such as `"assets/images/tomatoes.jpg"`.
3. Update the category `image` values in `FC_CATEGORIES` the same way.
4. Recompile with `npx tsc`.

## Recommended sizes

| Usage | Width | Aspect |
|---|---|---|
| Product cards | 600 px | 1:1 |
| Product detail stage | 900 px | 1:1 |
| Category circles | 300 px | 1:1 |
| Promotional banners | 1400 px | 16:9 |
| Hero image | 1000 px | 4:3.4 |
| Delivery partner avatar | 200 px | 1:1 |

## Licensing note

Before publishing commercially, confirm you hold the rights to every image you
use — particularly for product photography, where presenting an unrelated stock
photo as a specific branded SKU would be misleading.
