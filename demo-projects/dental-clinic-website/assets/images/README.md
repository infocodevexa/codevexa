# Local images

SmileCare uses live photography from the Unsplash CDN, so this folder is
intentionally empty.

Every image URL follows this pattern:

```
https://images.unsplash.com/photo-<id>?auto=format&fit=crop&w=<width>&q=80
```

If a remote image ever fails to load, `main.ts` swaps it for a branded inline
SVG placeholder (`FALLBACK_IMAGE`) so the layout never shows a broken-image icon.

## Switching to self-hosted assets

1. Download the images you want into this folder (e.g. `hero-clinic.jpg`).
2. Replace the `src` values in the HTML pages.
3. Keep the `alt` text descriptive and the `loading="lazy"` attribute on
   below-the-fold images.

## Recommended sizes

| Usage | Width | Aspect |
|---|---|---|
| Hero frame | 900 px | 4:4.2 |
| Treatment cards | 700 px | 16:10 |
| Doctor portraits | 700 px | 4:4.2 |
| Gallery tiles | 900–1200 px | mixed |
| Testimonial avatars | 120 px | 1:1 |
| Before / after | 900 px | 4:3 |

## Licensing note

Before publishing commercially, confirm that you hold the rights to every image
you use — particularly for the **before/after smile gallery**, where presenting
unrelated stock photographs as genuine treatment results would be misleading.
