
// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

export default defineConfig({
	site: 'https://ultraviolet33.github.io',
	base: process.env.NODE_ENV === 'production' ? '/lingua' : '/',

	integrations: [
		starlight({
			title: 'Lingua',
			components: {
				Header: './src/components/Header.astro',
			},

			sidebar: [
				{
					label: 'Coréen',
					items: [
						{
							autogenerate: {
								directory: 'coreen',
							},
						},
					],
				},
				{
					label: 'Arabe',
					items: [
						{
							autogenerate: {
								directory: 'arabe',
							},
						},
					],
				},
			],
		}),
	],
});
