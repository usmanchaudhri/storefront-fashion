import { Suspense } from "react";
import { notFound } from "next/navigation";
import { ErrorBoundary } from "react-error-boundary";
import edjsHTML from "editorjs-html";
import xss from "xss";

import { executePublicGraphQL } from "@/lib/graphql";
import { ProductDetailsDocument, type ProductDetailsQuery } from "@/gql/graphql";
import { buildProductJsonLd, jsonLdScriptProps } from "@/lib/seo";
import { channelHref } from "@/lib/channel-path";
import { getStorefrontContent, buildPolicyLabelValues } from "@/lib/content/server";
import { resolveChannelCurrencyFromProduct } from "@/lib/channels/resolve-channel-currency";
import { CACHE_PROFILES, applyCacheProfile } from "@/lib/cache-manifest";
import { getDefaultGalleryImages, VariantSectionError } from "@/ui/components/pdp";
import { FashionCategoryHero } from "@/ui/components/themes/fashion/plp/fashion-category-hero";
import { FASHION_PDP_LAYOUT } from "./fashion-pdp-layout";
import { FashionProductAttributes } from "./fashion-product-attributes";
import { FashionVariantGalleryDynamic } from "./fashion-variant-gallery-dynamic";
import {
	FashionVariantSectionDynamic,
	FashionVariantSectionSkeleton,
} from "./fashion-variant-section-dynamic";
import { FashionProductGalleryFallback } from "./fashion-product-gallery";
import { FashionRelatedProducts } from "./fashion-related-products";

const parser = edjsHTML();

async function getProductData(slug: string, channel: string) {
	"use cache";
	applyCacheProfile(CACHE_PROFILES.products, slug);

	const result = await executePublicGraphQL(ProductDetailsDocument, {
		variables: {
			slug: decodeURIComponent(slug),
			channel,
		},
		revalidate: 300,
	});

	if (!result.ok) {
		console.error(`[getProductData] Failed to fetch product ${slug} for ${channel}:`, result.error.message);
		return null;
	}

	return result.data.product;
}

function parseDescription(description: string | null | undefined): string[] | null {
	if (!description) return null;

	try {
		const parsed = parser.parse(JSON.parse(description));
		return parsed.map((html: string) => xss(html)).filter(Boolean);
	} catch {
		return [xss(`<p>${description}</p>`)].filter(Boolean);
	}
}

function extractProductAttributes(product: NonNullable<ProductDetailsQuery["product"]>) {
	const variantAttributeSlugs = ["size", "color", "colour", "variant", "bundle"];
	const internalAttributeSlugs = ["care-instructions", "care"];

	return (product.attributes || [])
		.filter((attr) => attr.attribute.name)
		.filter((attr) => !variantAttributeSlugs.includes((attr.attribute.slug ?? "").toLowerCase()))
		.filter((attr) => !internalAttributeSlugs.includes((attr.attribute.slug ?? "").toLowerCase()))
		.map((attr) => ({
			name: attr.attribute.name!,
			value:
				attr.values.length === 1
					? attr.values[0]?.name ?? ""
					: attr.values.map((v) => v.name ?? "").filter(Boolean),
		}))
		.filter((attr) => {
			if (Array.isArray(attr.value)) return attr.value.length > 0;
			return attr.value !== "";
		});
}

function extractCareInstructions(product: NonNullable<ProductDetailsQuery["product"]>): string | null {
	const careAttr = (product.attributes || []).find(
		(attr) =>
			attr.attribute.slug === "care-instructions" ||
			attr.attribute.slug === "care" ||
			(attr.attribute.name ?? "").toLowerCase().includes("care"),
	);

	return (
		careAttr?.values
			.map((v) => v.name)
			.filter(Boolean)
			.join(". ") || null
	);
}

export async function FashionProductShell({
	params: paramsPromise,
	searchParams,
}: {
	params: Promise<{ slug: string; channel: string }>;
	searchParams: Promise<{ variant?: string }>;
}) {
	const params = await paramsPromise;
	const [product, content] = await Promise.all([
		getProductData(params.slug, params.channel),
		getStorefrontContent(params.channel),
	]);

	if (!product) {
		notFound();
	}

	const currency = resolveChannelCurrencyFromProduct(product);
	const policyLabels = buildPolicyLabelValues(content.policies, { currency });
	const descriptionHtml = parseDescription(product.description);
	const productAttributes = extractProductAttributes(product);
	const careInstructions = extractCareInstructions(product);
	const defaultImages = getDefaultGalleryImages(product);

	const breadcrumbs = [
		{ label: "Home", href: channelHref(params.channel, "/") },
		...(product.category
			? [
					{
						label: product.category.name,
						href: channelHref(params.channel, `/categories/${product.category.slug}`),
					},
				]
			: []),
		{ label: product.name, href: channelHref(params.channel, `/products/${product.slug}`) },
	];

	const productJsonLd = buildProductJsonLd({
		name: product.name,
		description: product.seoDescription || product.name,
		images: defaultImages.length > 0 ? defaultImages.map((img) => img.url) : undefined,
		brand: product.category?.name,
		url: channelHref(params.channel, `/products/${product.slug}`),
		priceRange: product.pricing?.priceRange?.start?.gross
			? {
					lowPrice: product.pricing.priceRange.start.gross.amount,
					highPrice:
						product.pricing.priceRange.stop?.gross?.amount || product.pricing.priceRange.start.gross.amount,
					currency: product.pricing.priceRange.start.gross.currency,
				}
			: null,
		inStock: product.variants?.some((v) => v.quantityAvailable) ?? false,
		variantCount: product.variants?.length ?? 0,
	});

	const lcpImage = defaultImages[0];
	const galleryFallback = lcpImage ? (
		<FashionProductGalleryFallback
			src={lcpImage.url}
			alt={lcpImage.alt ?? product.name}
			imageCount={defaultImages.length}
		/>
	) : null;

	const layout = FASHION_PDP_LAYOUT;

	return (
		<div className="flex min-h-screen flex-col bg-background">
			{lcpImage ? <link rel="preload" as="image" href={lcpImage.url} fetchPriority="high" /> : null}
			{productJsonLd ? <script {...jsonLdScriptProps(productJsonLd)} /> : null}

			<FashionCategoryHero breadcrumbs={breadcrumbs} />

			<main className={layout.main}>
				<div className={layout.grid}>
					<div className={layout.galleryColumn}>
						<Suspense fallback={galleryFallback}>
							<FashionVariantGalleryDynamic product={product} searchParams={searchParams} />
						</Suspense>
					</div>

					<div className={layout.infoColumn}>
						<h1 className="order-2 font-display text-xl font-semibold italic leading-tight tracking-tight text-foreground sm:text-2xl">
							{product.name}
						</h1>

						<ErrorBoundary FallbackComponent={VariantSectionError}>
							<Suspense fallback={<FashionVariantSectionSkeleton />}>
								<FashionVariantSectionDynamic
									product={product}
									channel={params.channel}
									searchParams={searchParams}
								/>
							</Suspense>
						</ErrorBoundary>

						<div className="order-4 mt-6">
							<FashionProductAttributes
								descriptionHtml={descriptionHtml}
								attributes={productAttributes}
								careInstructions={careInstructions}
								policyLabels={policyLabels}
								channel={params.channel}
							/>
						</div>
					</div>
				</div>

				{product.category ? (
					<div className={layout.belowGrid}>
						<Suspense fallback={null}>
							<FashionRelatedProducts
								channel={params.channel}
								categorySlug={product.category.slug}
								categoryName={product.category.name}
								excludeProductId={product.id}
							/>
						</Suspense>
					</div>
				) : null}
			</main>
		</div>
	);
}
