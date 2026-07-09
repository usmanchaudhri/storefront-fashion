/** Homepage section config — collection slugs and promo content for Phase 4 sections. */

export const fashionHomePromo = {
	eyebrow: "Limited time",
	title: "Up to 40% off pre-loved outerwear",
	description: "Curated coats and jackets — inspected, cleaned, and ready to wear.",
	href: "/collections/sale",
	image: "/fashion/outerwear.jpg",
	imageAlt: "Vintage outerwear on wooden hangers",
} as const;

export const fashionFeaturedCollection = {
	slug: "most-wanted",
	title: "Editor's picks",
	subtitle: "Hand-selected favorites from our buyers",
	href: "/collections/most-wanted",
	productCount: 8,
} as const;

export const fashionTrendingSection = {
	title: "This week's finds",
	subtitle: "Fresh arrivals added daily",
	href: "/collections/new-arrivals",
	productCount: 8,
} as const;

export const fashionSaleStrip = {
	title: "Sale corner",
	subtitle: "Reduced pre-loved pieces",
	href: "/collections/sale",
	image: "/fashion/vintage.jpg",
	imageAlt: "Vintage clothing rack",
} as const;
