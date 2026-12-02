import tailwindcss from '@tailwindcss/vite';
import sitemap from "@astrojs/sitemap";
import { defineConfig, fontProviders } from "astro/config";

export default defineConfig({
	// Every stylesheet is written into its page, so that no request for styles holds back the first paint: measured on a
	// phone with slow 4G, a linked stylesheet held each page's first paint back by 300 to 990 milliseconds.
	build: { inlineStylesheets: "always" },
	// The site's address, which a publish gives a static build; without it the pages name no canonical address and the
	// build writes no sitemap.
	site: process.env.SITE_URL || undefined,
	integrations: process.env.SITE_URL ? [sitemap()] : [],
	// The fonts are the @fontsource files that the lockfile installs, served from the site itself through Astro's fonts
	// option: no request to a font service, the first face preloaded, and fallbacks whose metrics match, so text does not move
	// when a face arrives. Each family keeps its licence, the SIL Open Font License; see the README.
	fonts: [
		{
			provider: fontProviders.local(),
			name: "Epilogue",
			cssVariable: "--font-epilogue",
			fallbacks: ["sans-serif"],
			display: "swap",
			options: {
				variants: [
					{ src: ["@fontsource-variable/epilogue/files/epilogue-latin-wght-normal.woff2"], weight: "700 900", style: "normal" },
				],
			},
		},
		{
			provider: fontProviders.local(),
			name: "Literata",
			cssVariable: "--font-literata",
			fallbacks: ["serif"],
			display: "swap",
			options: {
				variants: [
					{ src: ["@fontsource-variable/literata/files/literata-latin-wght-normal.woff2"], weight: "400 600", style: "normal" },
				],
			},
		},
	],
  vite: { plugins: [tailwindcss()] },
  devToolbar: { enabled: false },
});
