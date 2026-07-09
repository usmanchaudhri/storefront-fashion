import type { SearchProduct } from "@/lib/search";
import type { ProductListItemFragment } from "@/gql/graphql";
import { transformToProductCard } from "@/ui/components/plp/utils";
import type { ProductCardData } from "@/ui/components/plp/product-card";
import type { FashionProductCardData } from "../home/fashion-product-card";

export function productCardToFashion(card: ProductCardData): FashionProductCardData {
	return {
		id: card.id,
		name: card.name,
		href: card.href,
		price: card.price,
		currency: card.currency,
		image: card.image,
		imageAlt: card.imageAlt ?? card.name,
		condition: card.badge ?? undefined,
		brand: card.brand,
		compareAtPrice: card.compareAtPrice,
		colors: card.colors,
	};
}

export function transformToFashionProductCard(
	product: ProductListItemFragment,
	channel: string,
): FashionProductCardData {
	return productCardToFashion(transformToProductCard(product, channel));
}

export function searchProductToFashion(product: SearchProduct): FashionProductCardData {
	return {
		id: product.id,
		name: product.name,
		href: `/products/${product.slug}`,
		price: product.price,
		currency: product.currency,
		image: product.thumbnailUrl ?? "/placeholder.svg",
		imageAlt: product.thumbnailAlt ?? product.name,
		brand: product.categoryName,
	};
}
