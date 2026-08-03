/** @type {import('tailwindcss').Config} */
module.exports = {
	content: ["./src/**/*.{ts,tsx}"],
	darkMode: "class",
	theme: {
		extend: {
			colors: {
				background: "var(--background)",
				foreground: "var(--foreground)",
				"brand-orange": "var(--brand-orange, #fda328)",
				"brand-orange-dark": "var(--brand-orange-dark, #e77f20)",
				card: {
					DEFAULT: "var(--card)",
					foreground: "var(--card-foreground)",
				},
				popover: {
					DEFAULT: "var(--popover)",
					foreground: "var(--popover-foreground)",
				},
				primary: {
					DEFAULT: "var(--primary)",
					foreground: "var(--primary-foreground)",
				},
				secondary: {
					DEFAULT: "var(--secondary)",
					foreground: "var(--secondary-foreground)",
				},
				muted: {
					DEFAULT: "var(--muted)",
					foreground: "var(--muted-foreground)",
				},
				accent: {
					DEFAULT: "var(--accent)",
					foreground: "var(--accent-foreground)",
				},
				destructive: {
					DEFAULT: "var(--destructive)",
					foreground: "var(--destructive-foreground)",
				},
				success: {
					DEFAULT: "var(--success)",
					foreground: "var(--success-foreground)",
				},
				border: "var(--border)",
				input: "var(--input)",
				ring: "var(--ring)",
			},
			borderRadius: {
				lg: "var(--radius)",
				md: "calc(var(--radius) - 2px)",
				sm: "calc(var(--radius) - 4px)",
				xl: "calc(var(--radius) + 4px)",
				button: "var(--radius-button)",
				card: "var(--radius-card)",
			},
			maxWidth: {
				content: "var(--container-content)",
				wide: "var(--container-wide)",
				"super-wide": "var(--container-super-wide)",
			},
			spacing: {
				"section-sm": "var(--section-space-sm)",
				"section-md": "var(--section-space-md)",
				"section-lg": "var(--section-space-lg)",
			},
			fontSize: {
				display: ["var(--text-display)", { lineHeight: "1", letterSpacing: "-0.03em", fontWeight: "700" }],
				h1: ["var(--text-h1)", { lineHeight: "1.05", letterSpacing: "-0.02em", fontWeight: "700" }],
				h2: ["var(--text-h2)", { lineHeight: "1.12", letterSpacing: "-0.015em", fontWeight: "600" }],
				h3: ["var(--text-h3)", { lineHeight: "1.25", letterSpacing: "-0.005em", fontWeight: "600" }],
				lead: ["var(--text-lead)", { lineHeight: "1.55" }],
				eyebrow: ["var(--text-eyebrow)", { lineHeight: "1.4", letterSpacing: "0.1em", fontWeight: "600" }],
			},
			fontFamily: {
				sans: [
					"var(--font-inter)",
					"Inter",
					"ui-sans-serif",
					"system-ui",
					"-apple-system",
					"BlinkMacSystemFont",
					"Segoe UI",
					"Roboto",
					"sans-serif",
				],
				display: ["var(--font-inter)", "Inter", "ui-sans-serif", "system-ui", "sans-serif"],
				nav: ["var(--font-inter)", "Inter", "ui-sans-serif", "system-ui", "sans-serif"],
				mono: ["var(--font-geist-mono)", "ui-monospace", "monospace"],
			},
			borderColor: {
				DEFAULT: "var(--border)",
			},
			ringColor: {
				DEFAULT: "var(--ring)",
			},
			keyframes: {
				"accordion-down": {
					from: { height: "0" },
					to: { height: "var(--radix-accordion-content-height)" },
				},
				"accordion-up": {
					from: { height: "var(--radix-accordion-content-height)" },
					to: { height: "0" },
				},
				"skeleton-fade-in": {
					from: { opacity: "0" },
					to: { opacity: "1" },
				},
				"cart-badge-pop": {
					"0%": { transform: "scale(1)" },
					"50%": { transform: "scale(1.4)" },
					"100%": { transform: "scale(1)" },
				},
			},
			animation: {
				"accordion-down": "accordion-down 0.2s ease-out",
				"accordion-up": "accordion-up 0.2s ease-out",
				// Delayed skeleton: invisible for 250ms, then fades in over 200ms
				// Prevents flash on fast loads while still showing feedback on slow loads
				"skeleton-delayed": "skeleton-fade-in 0.2s ease-in 0.25s forwards",
				// Longer delay for route-level loading (400ms)
				"skeleton-delayed-long": "skeleton-fade-in 0.2s ease-in 0.4s forwards",
				// Cart badge pop when item count increases
				"cart-badge-pop": "cart-badge-pop 0.3s ease-out",
			},
		},
	},
	plugins: [
		require("@tailwindcss/typography"),
		require("@tailwindcss/forms"),
		require("@tailwindcss/container-queries"),
		require("tailwindcss-animate"),
	],
};
