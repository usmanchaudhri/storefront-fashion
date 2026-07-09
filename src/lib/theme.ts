/**
 * Storefront theme selection — parallel theme layers (default | fashion).
 *
 * Set `NEXT_PUBLIC_STOREFRONT_THEME=fashion` to enable the OrangeShine-inspired
 * fashion chrome (tokens, header, footer). Default keeps the KayaPure supplement theme.
 */

export const STOREFRONT_THEMES = ["default", "fashion"] as const;

export type StorefrontTheme = (typeof STOREFRONT_THEMES)[number];

export function getStorefrontTheme(): StorefrontTheme {
	const raw = process.env.NEXT_PUBLIC_STOREFRONT_THEME?.trim().toLowerCase();
	if (raw === "fashion") {
		return "fashion";
	}
	return "default";
}

export function isFashionTheme(): boolean {
	return getStorefrontTheme() === "fashion";
}
