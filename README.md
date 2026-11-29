# Barebones SvelteKit site (Cloudflare Pages)

    npm install
    npm run dev

## Deploy on Cloudflare Pages

Connect the git repo in the Cloudflare dashboard (Workers & Pages → Create → Pages → Connect to Git) with:

- Framework preset: SvelteKit
- Build command: `npm run build`
- Build output directory: `.svelte-kit/cloudflare`

Or from the CLI after building:

    npx wrangler pages deploy .svelte-kit/cloudflare

Pages: `/`, `/experience`, `/portfolio`, `/contact` (in `src/routes/`).
