
// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

export default defineConfig({
	integrations: [
		starlight({
			title: 'Languages',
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
