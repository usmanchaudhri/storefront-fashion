import type { ProductCardData } from "@/ui/components/plp/product-card";
import { productCardToFashion } from "./fashion-product-utils";
import { FashionProductCard } from "../home/fashion-product-card";

const DEFAULT_IMAGE_SIZES =
	"(max-width: 640px) 50vw, (max-width: 1024px) 33vw, (max-width: 1280px) 25vw, 20vw";

interface FashionProductGridProps {
	products: ProductCardData[];
	channel: string;
	imageSizes?: string;
}

/** OS-style 5 → 4 → 3 → 2 column product grid for fashion PLP. */
export function FashionProductGrid({
	products,
	channel,
	imageSizes = DEFAULT_IMAGE_SIZES,
}: FashionProductGridProps) {
	return (
		<div
			className="grid w-full grid-cols-2 gap-1.5 sm:grid-cols-3 sm:gap-2 lg:grid-cols-4 lg:gap-2.5 xl:grid-cols-5"
			data-testid="ProductList"
		>
			{products.map((product, index) => (
				<FashionProductCard
					key={product.id}
					product={productCardToFashion(product)}
					channel={channel}
					priority={index < 5}
					imageSizes={imageSizes}
					showQuickView
				/>
			))}
		</div>
	);
}
