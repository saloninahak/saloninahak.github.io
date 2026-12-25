// @ts-check
import { defineConfig, fontProviders } from 'astro/config';

// https://astro.build/config
export default defineConfig({
	// The live address, used for social previews. Hosted on GitHub Pages from
	// the saloninahak.github.io repo. Change it if you add a custom domain.
	site: 'https://saloninahak.github.io',
	fonts: [
		{
			provider: fontProviders.fontsource(),
			name: 'Instrument Sans',
			cssVariable: '--font-sans',
			weights: ['400 700'],
			styles: ['normal', 'italic'],
			subsets: ['latin'],
			fallbacks: ['sans-serif'],
		},
	],
});
