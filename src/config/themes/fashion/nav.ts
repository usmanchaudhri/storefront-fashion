/**
 * Fashion theme navigation — Categories dropdown loads Women & Apparel from Saleor.
 */

export type FashionNavItem = {
	name: string;
	href: string;
	/** Highlight as sale / promo link */
	variant?: "sale";
	/** Sub-category nested under a root category */
	indent?: boolean;
	/** Root category label (Women, Apparel) */
	isSectionLabel?: boolean;
	/** Visual separator before this item (second root category) */
	sectionStart?: boolean;
};

/** Root category slugs fetched from Saleor for the Categories menu. */
export const fashionNavRootCategorySlugs = ["women", "apparel"] as const;
