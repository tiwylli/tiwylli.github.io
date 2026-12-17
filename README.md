# Portfolio

[Wylliam Cantin Charawi's portfolio](https://wylliamcantincharawi.dev/) is built with Next.js, TypeScript, HeroUI, and Tailwind CSS. The app lives in `portfolio/` and exports a static site for GitHub Pages. The layout was inspired by [DevPortfolio](https://ryanfitzgerald.github.io/devportfolio/).

## Develop locally

Use the Node.js version pinned in [`.nvmrc`](.nvmrc). With nvm, run `nvm install` from the repository root.

```sh
cd portfolio
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000).

## Check and preview the export

Run these commands from `portfolio/`.

```sh
npm run lint
npm run build
npm run preview
```

The build checks TypeScript and writes the static site to `portfolio/out/`. Preview serves that export at [127.0.0.1:3000](http://127.0.0.1:3000) with extensionless page URLs. Stop the dev server first or set `PORTFOLIO_PREVIEW_PORT` to use a different port. Run `npm run lint:fix` to apply ESLint's automatic fixes.

## Edit the portfolio

- Edit the introduction, résumé link, navigation, and entries in [`data/portfolio.ts`](portfolio/data/portfolio.ts). Add both `en` and `fr` for translated fields and keep slugs and media paths shared. Each navigation hash should match a homepage section ID.
- Edit interface translations in [`lib/messages.ts`](portfolio/lib/messages.ts). The site exports English HTML and remembers each visitor’s language choice in their browser. French copy uses Canadian French, and the résumé button opens the research PDF for the selected language.
- Add project and research images or videos to [`public/`](portfolio/public/) and use root-relative paths in the content. The `projects` and `research` entries generate their detail pages from their slugs. If you add or rename a detail route, update [`public/sitemap.xml`](portfolio/public/sitemap.xml) and the [root sitemap](sitemap.xml).
- Change homepage composition in [`app/page.tsx`](portfolio/app/page.tsx) and shared typography and styling in [`styles/globals.css`](portfolio/styles/globals.css). Site metadata defaults live in [`config/site.ts`](portfolio/config/site.ts).

## Deploy

Pull requests run lint and a production build. The [Pages workflow](.github/workflows/nextjs.yml) publishes `portfolio/out/` on pushes to `main` or when run manually. In the repository settings, set **Pages → Source** to **GitHub Actions**.

[MIT license](portfolio/LICENSE)
