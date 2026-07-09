/** Fashion theme brand configuration (B2C clothing). */

export const fashionBrandConfig = {
	siteName: "Klothing Fashion",
	copyrightHolder: "Klothing Fashion",
	organizationName: "Klothing Fashion",
	defaultBrand: "Klothing",
	tagline: "Pre-loved fashion, re-worn beautifully. Curated secondhand finds that feel brand new.",
	description:
		"Klothing Fashion is a curated marketplace for quality secondhand clothing. Shop sustainably — new drops, timeless basics, and one-of-a-kind pieces.",
	logoAriaLabel: "Klothing Fashion homepage",
	titleTemplate: "%s | Klothing Fashion",
	announcement: {
		enabled: true,
		message: "Pre-loved pieces, limited quantities — shop the latest drop.",
		href: "/collections/sale",
	},
	social: {
		facebook: "https://www.facebook.com/",
		twitter: "https://twitter.com/",
		instagram: "https://www.instagram.com/",
		pinterest: "https://www.pinterest.com/",
	},
	contact: {
		phone: "+1 (555) 123-4567",
		hours: "8:00 am – 5:30 pm (Mon – Fri)",
		addressLines: ["123 Fashion Avenue", "New York, NY 10001"],
	},
} as const;

export function getFashionCopyrightText(year: number): string {
	return `Copyright ${year} ${fashionBrandConfig.copyrightHolder.toUpperCase()}. ALL RIGHTS RESERVED.`;
}
