/** @type {import('tailwindcss').Config} */
export default {
	darkMode: "class",
	content: ["./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}"],
	theme: {
		extend: {
			borderRadius: {
				DEFAULT: "1rem",
				"3xl": "1.5rem",
				"4xl": "2rem",
			},
			colors: {
				cyan: {
					50: "#f0f9ff",
					100: "#e0f2fe",
					200: "#bae6fd",
					300: "#7dd3fc",
					400: "#38bdf8",
					500: "#06b6d4",
					600: "#0891b2",
					700: "#0e7490",
					800: "#155e75",
					900: "#164e63",
				},
				emerald: {
					50: "#f0fdf4",
					100: "#dcfce7",
					200: "#bbf7d0",
					300: "#86efac",
					400: "#4ade80",
					500: "#22c55e",
					600: "#16a34a",
					700: "#15803d",
					800: "#166534",
					900: "#145231",
				},
			},
			boxShadow: {
				"glass": "0 8px 32px 0 rgba(31, 38, 135, 0.37)",
				"glass-lg": "0 8px 32px 0 rgba(31, 38, 135, 0.5)",
				"glow": "0 0 20px rgba(6, 182, 212, 0.3)",
				"glow-lg": "0 0 40px rgba(6, 182, 212, 0.4)",
			},
			backdropBlur: {
				xs: "2px",
				sm: "4px",
				md: "12px",
				lg: "16px",
				xl: "24px",
			},
		},
	},
	plugins: [
		require("@tailwindcss/typography"),
		function ({ addComponents }) {
			addComponents({
				".glass": {
					"@apply backdrop-blur-xl bg-white/10 dark:bg-black/30 border border-white/20 dark:border-white/10 rounded-3xl shadow-glass": {},
				},
				".glass-lg": {
					"@apply backdrop-blur-xl bg-white/10 dark:bg-black/30 border border-white/20 dark:border-white/10 rounded-3xl shadow-glass-lg": {},
				},
				".glass-card": {
					"@apply backdrop-blur-xl bg-gradient-to-br from-white/10 to-white/5 dark:from-black/40 dark:to-black/20 border border-white/20 dark:border-emerald-500/20 rounded-3xl shadow-glass hover:shadow-glass-lg transition-all duration-300": {},
				},
			});
		},
	],
};
