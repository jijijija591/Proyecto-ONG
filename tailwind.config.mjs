import defaultTheme from 'tailwindcss/defaultTheme'

/** @type {import('tailwindcss').Config} */
export default {
	content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
	theme: {
		fontFamily: {
			lostamasta: ['LostaMasta', ...defaultTheme.fontFamily.sans],
			montserrat: ['Montserrat Variable', ...defaultTheme.fontFamily.sans],
		},
		extend: {
			colors: {
				'principal-1': '#F8A1C4',
				'principal-2': '#EC82C0',
				'principal-3': '#FFBBD7',
				'seconday-1': '#6C6B6D',
				'seconday-2': '#FFC5EC',
			},
		}
	},
	plugins: [],
}
