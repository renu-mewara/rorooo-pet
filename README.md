# Rooroo website (React + Vite)

## Chalane ka tarika (computer par)
```
npm install
npm run dev        # http://localhost:5173
npm run build      # final site "dist" folder me banti hai
```

## Kya kahan badalna hai
- Naam, number, address, colours, texts, products: `public/data/data.json`
- Product photos: `public/assets/products/`  (hero: `public/assets/hero/`, logo: `public/assets/logo/logo.png`)
- Extra photos: product me `"images": ["a.jpg","b.jpg"]` likho, ya `main-2.jpg ... main-6.jpg` naam se folder me daalo
- Design (CSS): `src/index.css`
- Pages: `src/pages/`, chhote parts: `src/components/`

## Deploy
- Netlify / Cloudflare Pages / Vercel: repo connect karo. Build command `npm run build`, publish folder `dist`.
- GitHub Pages: repo Settings > Pages > Source = "GitHub Actions". Push karte hi `.github/workflows/deploy.yml` site deploy kar dega.
