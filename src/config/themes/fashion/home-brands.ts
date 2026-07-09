/** Fashion homepage — best-selling brand tiles below the hero. */

export type FashionHomeBrand = {
	name: string;
	subtitle: string;
	href: string;
	image: string;
	imageAlt: string;
};

export const fashionHomeBestSellingBrands: FashionHomeBrand[] = [
	{
		name: "Patagonia",
		subtitle: "Outdoor & fleece",
		href: "/search?query=Patagonia",
		image: "/fashion/outerwear.jpg",
		imageAlt: "Patagonia-style outdoor jacket on a hanger",
	},
	{
		name: "Everlane",
		subtitle: "Modern essentials",
		href: "/search?query=Everlane",
		image: "/fashion/best-sellers.jpg",
		imageAlt: "Folded minimalist knitwear and basics",
	},
	{
		name: "Nike",
		subtitle: "Athletic & streetwear",
		href: "/search?query=Nike",
		image: "/fashion/products/t-shirts-1.jpg",
		imageAlt: "Athletic tee and sportswear",
	},
	{
		name: "Ralph Lauren",
		subtitle: "Classic American",
		href: "/search?query=Ralph%20Lauren",
		image: "/fashion/vintage.jpg",
		imageAlt: "Classic preppy clothing on wooden hangers",
	},
	{
		name: "Free People",
		subtitle: "Bohemian styles",
		href: "/search?query=Free%20People",
		image: "/fashion/long-dresses.jpg",
		imageAlt: "Flowing bohemian dress",
	},
];
