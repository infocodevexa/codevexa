# Local images

Foodora uses live, optimised photography from the Unsplash CDN, so this folder is
intentionally empty.

Every image URL in the project follows this pattern:

```
https://images.unsplash.com/photo-<id>?auto=format&fit=crop&w=<width>&q=80
```

To switch to self-hosted assets:

1. Download the images you want into this folder (e.g. `hero-burger.jpg`).
2. Replace the `src` values in `index.html` and in the `FOOD_ITEMS` catalogue
   inside `assets/ts/main.ts`.
3. Recompile TypeScript with `npx tsc`.

Recommended sizes:

| Usage | Width | Aspect |
|---|---|---|
| Hero plate | 900 px | 1:1 |
| Dish cards | 700 px | 4:3 |
| Offer cards | 800 px | 16:11 |
| Gallery | 900–1200 px | mixed |
| Chef portraits | 700 px | 4:4.4 |
| Avatars | 120 px | 1:1 |
