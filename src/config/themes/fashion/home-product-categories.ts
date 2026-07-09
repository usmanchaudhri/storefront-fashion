/** Fashion homepage — category rows under “Shop the edit”. */

export type FashionHomeProductCategory = {
	title: string;
	slug: string;
	href: string;
};

export const fashionHomeProductCategories: FashionHomeProductCategory[] = [
	{ title: "T-Shirts", slug: "t-shirts", href: "/categories/t-shirts" },
	{ title: "Dresses", slug: "dresses", href: "/categories/dresses" },
	{ title: "Socks", slug: "socks", href: "/categories/socks" },
	{ title: "Jeans", slug: "jeans", href: "/categories/jeans" },
	{ title: "Sweaters", slug: "sweaters", href: "/categories/sweaters" },
];

export const FASHION_PRODUCTS_PER_CATEGORY = 5;
