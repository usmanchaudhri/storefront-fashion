import {
	fashionPlaceholderProducts,
	type FashionPlaceholderProduct,
} from "@/config/themes/fashion/home-product-placeholders";
import type { ProductCardData } from "@/ui/components/plp/product-card";
import { channelHref } from "@/lib/channel-path";

/** Map demo placeholder catalog entries to PLP product cards. */
export function placeholderToProductCard(
	placeholder: FashionPlaceholderProduct,
	channel: string,
	categorySlug: string,
): ProductCardData {
	const categoryHref = channelHref(channel, `/categories/${categorySlug}`);

	return {
		id: placeholder.id,
		name: placeholder.name,
		slug: placeholder.slug,
		price: placeholder.price,
		currency: placeholder.currency,
		image: placeholder.image,
		imageAlt: placeholder.imageAlt,
		href: categoryHref,
		badge: placeholder.condition === "Vintage" ? "New" : null,
		category: {
			id: placeholder.id,
			name: categorySlug,
			slug: categorySlug,
		},
	};
}

/** Demo placeholders when a Saleor category has no published products yet. */
export function getCategoryPlaceholderProductCards(
	slug: string,
	channel: string,
	limit?: number,
): ProductCardData[] {
	const placeholders = fashionPlaceholderProducts[slug] ?? [];

	return placeholders
		.slice(0, limit ?? placeholders.length)
		.map((placeholder) => placeholderToProductCard(placeholder, channel, slug));
}

export function hasCategoryPlaceholders(slug: string): boolean {
	return (fashionPlaceholderProducts[slug]?.length ?? 0) > 0;
}
