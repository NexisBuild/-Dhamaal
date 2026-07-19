# Dhamaal image assets

All website images are served locally from `/images/...` through Next.js `public/images`.

## Editorial images

- `hero.jpg` — homepage hero editorial image (`src/app/page.tsx`)
- `about.jpg` — about page studio image (`src/app/about/page.tsx`)

## Product images

- `product-tee-1.jpg` — graphic tee product imagery
- `product-tee-2.jpg` — black/neon tee product imagery
- `product-tee-3.jpg` — truck-art / cream tee product imagery
- `product-jeans-1.jpg` — light-wash denim product imagery
- `product-jeans-2.jpg` — black/distressed denim product imagery
- `product-jeans-3.jpg` — cargo/vintage denim product imagery

The 30 static products in `src/lib/products.ts` reuse these six product images with different color backgrounds, badges, categories, and product details. This keeps the site fast and avoids external image dependencies.
