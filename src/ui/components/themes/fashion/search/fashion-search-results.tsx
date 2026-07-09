import type { SearchProduct } from "@/lib/search";
import { FashionProductCard } from "../home/fashion-product-card";
import { searchProductToFashion } from "../plp/fashion-product-utils";

type Props = {
	products: SearchProduct[];
	channel: string;
};

export function FashionSearchResults({ products, channel }: Props) {
	if (products.length === 0) {
		return null;
	}

	return (
		<div
			className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4 lg:gap-5 xl:grid-cols-5"
			data-testid="SearchResults"
		>
			{products.map((product, index) => (
				<FashionProductCard
					key={product.id}
					product={searchProductToFashion(product)}
					channel={channel}
					priority={index < 5}
					showQuickView
				/>
			))}
		</div>
	);
}
