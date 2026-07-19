/** Fashion homepage — category rows under “Shop the edit”. */

export type FashionHomeProductCategory = {
	title: string;
	slug: string;
	href: string;
};

export const fashionHomeProductCategories: FashionHomeProductCategory[] = [
	{ title: "Dresses", slug: "dresses", href: "/categories/dresses" },
	{ title: "Jeans", slug: "jeans", href: "/categories/jeans" },
	{ title: "Sweaters", slug: "sweaters", href: "/categories/sweaters" },
];

export const FASHION_PRODUCTS_PER_CATEGORY = 5;
