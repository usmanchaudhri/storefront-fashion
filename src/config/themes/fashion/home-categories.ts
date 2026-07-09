/** Curated homepage category tiles — local placeholder images in /public/fashion/. */

export type FashionHomeCategory = {
	title: string;
	subtitle: string;
	href: string;
	image: string;
	imageAlt: string;
};

export const fashionHomeCategories: FashionHomeCategory[] = [
	{
		title: "Most Wanted",
		subtitle: "Trending pre-loved picks",
		href: "/collections/most-wanted",
		image: "/fashion/most-wanted.jpg",
		imageAlt: "Woman carrying shopping bags in a city street",
	},
	{
		title: "Latest Drops",
		subtitle: "Fresh arrivals this week",
		href: "/collections/new-arrivals",
		image: "/fashion/latest-drops.jpg",
		imageAlt: "Clothing rack with colorful garments",
	},
	{
		title: "Best Sellers",
		subtitle: "Community favorites",
		href: "/collections/best-sellers",
		image: "/fashion/best-sellers.jpg",
		imageAlt: "Folded sweaters and knitwear on a shelf",
	},
	{
		title: "Long Dresses",
		subtitle: "Elegant floor-length styles",
		href: "/categories/dresses",
		image: "/fashion/long-dresses.jpg",
		imageAlt: "Woman wearing a long flowing dress",
	},
	{
		title: "Outerwear",
		subtitle: "Coats, jackets & layers",
		href: "/categories/outerwear",
		image: "/fashion/outerwear.jpg",
		imageAlt: "Leather jacket on a hanger",
	},
	{
		title: "Vintage Finds",
		subtitle: "One-of-a-kind classics",
		href: "/collections/vintage",
		image: "/fashion/vintage.jpg",
		imageAlt: "Vintage clothing on wooden hangers",
	},
];

export const fashionHeroImage = {
	src: "/fashion/hero.jpg",
	alt: "Group of people in vintage clothing walking together outdoors",
};
