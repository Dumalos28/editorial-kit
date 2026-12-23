// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

/**
 * Deployed on GitHub Pages as a project site:
 *   SITE_URL   = https://<user>.github.io
 *   BASE_PATH  = /<repo>/
 * Locally both are unset and the site is served from the root.
 */
const site = process.env.SITE_URL || 'https://dumalos28.github.io';
const base = process.env.BASE_PATH || '/';

export default defineConfig({
	site,
	base,
	trailingSlash: 'ignore',
	build: { format: 'directory' },

	integrations: [
		sitemap({
			filter: (page) => !page.endsWith('/404/') && !page.endsWith('/404'),
		}),
	],

	vite: {
		plugins: [tailwindcss()],
	},

	devToolbar: { enabled: false },
});
