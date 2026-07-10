/**
 * Fashion theme navigation — Categories dropdown loads root categories from Saleor.
 */

export type FashionNavItem = {
	name: string;
	href: string;
	/** Highlight as sale / promo link */
	variant?: "sale";
	/** Sub-category nested under a root category */
	indent?: boolean;
	/** Root category label (Women, Men, etc.) */
	isSectionLabel?: boolean;
	/** Visual separator before this item (stacked / mobile nav) */
	sectionStart?: boolean;
};

/** One root category column in the Categories mega menu. */
export type FashionNavCategoryColumn = {
	name: string;
	slug: string;
	href: string;
	children: Array<{ name: string; href: string }>;
};

/** Root category slugs fetched from Saleor for the Categories menu. */
export const fashionNavRootCategorySlugs = ["women", "men", "apparel", "accessories"] as const;

export type FashionNavRootCategorySlug = (typeof fashionNavRootCategorySlugs)[number];
