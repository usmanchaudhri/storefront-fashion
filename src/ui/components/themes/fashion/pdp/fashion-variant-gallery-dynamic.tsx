import { getGalleryImages, resolveSelectedVariantId, type Product } from "@/ui/components/pdp/gallery-utils";
import { FashionProductGallery } from "./fashion-product-gallery";

interface FashionVariantGalleryDynamicProps {
	product: Product;
	searchParams: Promise<{ variant?: string }>;
}

export async function FashionVariantGalleryDynamic({
	product,
	searchParams,
}: FashionVariantGalleryDynamicProps) {
	const { variant: variantParam } = await searchParams;
	const variants = product.variants ?? [];
	const selectedVariantId = resolveSelectedVariantId(product, variantParam);
	const selectedVariant = variants.find((v) => v.id === selectedVariantId);
	const images = getGalleryImages(product, selectedVariant);

	return <FashionProductGallery images={images} productName={product.name} />;
}
