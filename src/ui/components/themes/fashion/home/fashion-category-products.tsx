import { ArrowUpRight } from "lucide-react";
import {
	FASHION_PRODUCTS_PER_CATEGORY,
	fashionHomeProductCategories,
} from "@/config/themes/fashion/home-product-categories";
import { fashionPlaceholderProducts } from "@/config/themes/fashion/home-product-placeholders";
import { ProductListByCategoryDocument, type ProductListItemFragment } from "@/gql/graphql";
import { CACHE_PROFILES, applyCacheProfile } from "@/lib/cache-manifest";
import { executePublicGraphQL } from "@/lib/graphql";
import { channelHref } from "@/lib/channel-path";
import { localeConfig } from "@/config/locale";
import { hasDiscountInPriceRange } from "@/lib/pricing";
import { LinkWithChannel } from "@/ui/atoms/link-with-channel";
import { FashionProductCard, type FashionProductCardData } from "./fashion-product-card";

const IMAGE_SIZES = "(max-width: 640px) 45vw, (max-width: 1024px) 30vw, calc((min(100vw, 90rem) - 4rem) / 5)";

async function fetchCategoryProducts(slug: string, channel: string): Promise<ProductListItemFragment[]> {
	"use cache";
	applyCacheProfile(CACHE_PROFILES.categories, `fashion-home:${slug}:${channel}`);

	const result = await executePublicGraphQL(ProductListByCategoryDocument, {
		variables: { slug, channel, first: FASHION_PRODUCTS_PER_CATEGORY },
		revalidate: 300,
	});

	if (!result.ok) {
		return [];
	}

	return result.data.category?.products?.edges.map(({ node }) => node) ?? [];
}

function toCardFromSaleor(product: ProductListItemFragment, channel: string): FashionProductCardData {
	const startPrice = product.pricing?.priceRange?.start?.gross;
	const isSale = hasDiscountInPriceRange(
		product.pricing?.priceRange,
		product.pricing?.priceRangeUndiscounted,
	);

	return {
		id: product.id,
		name: product.name,
		href: channelHref(channel, `/products/${product.slug}`),
		price: startPrice?.amount ?? 0,
		currency: startPrice?.currency ?? localeConfig.fallbackCurrency,
		image: product.thumbnail?.url ?? "/placeholder.svg",
		imageAlt: product.thumbnail?.alt ?? product.name,
		condition: isSale ? "Sale" : "Pre-loved",
	};
}

function toCardFromPlaceholder(
	product: (typeof fashionPlaceholderProducts)[string][number],
	channel: string,
	categoryHref: string,
): FashionProductCardData {
	return {
		id: product.id,
		name: product.name,
		href: channelHref(channel, categoryHref),
		price: product.price,
		currency: product.currency,
		image: product.image,
		imageAlt: product.imageAlt,
		condition: product.condition,
	};
}

async function resolveCategoryProducts(
	slug: string,
	channel: string,
	categoryHref: string,
): Promise<FashionProductCardData[]> {
	const fromApi = await fetchCategoryProducts(slug, channel);

	if (fromApi.length > 0) {
		return fromApi.slice(0, FASHION_PRODUCTS_PER_CATEGORY).map((p) => toCardFromSaleor(p, channel));
	}

	const placeholders = fashionPlaceholderProducts[slug] ?? [];
	return placeholders
		.slice(0, FASHION_PRODUCTS_PER_CATEGORY)
		.map((p) => toCardFromPlaceholder(p, channel, categoryHref));
}

export async function FashionCategoryProducts({ channel }: { channel: string }) {
	const rows = await Promise.all(
		fashionHomeProductCategories.map(async (category) => {
			const products = await resolveCategoryProducts(category.slug, channel, category.href);
			return { ...category, products };
		}),
	);

	const visibleRows = rows.filter((row) => row.products.length > 0);

	if (visibleRows.length === 0) {
		return null;
	}

	return (
		<div className="mt-10 space-y-10 border-t border-border pt-10">
			{visibleRows.map((row) => (
				<article key={row.slug}>
					<div className="mb-4 flex items-center justify-between gap-3">
						<h3 className="font-display text-lg font-semibold tracking-tight text-foreground sm:text-xl lg:text-2xl">
							{row.title}
						</h3>
						<LinkWithChannel
							href={row.href}
							channel={channel}
							prefetch={false}
							className="inline-flex items-center gap-1 text-xs font-medium text-muted-foreground transition-colors hover:text-brand-orange-dark sm:text-sm"
						>
							Shop all
							<ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
						</LinkWithChannel>
					</div>

					<div className="grid grid-cols-2 gap-1.5 sm:grid-cols-3 sm:gap-2 lg:grid-cols-5">
						{row.products.map((product, index) => (
							<FashionProductCard
								key={product.id}
								product={product}
								channel={channel}
								priority={index < 2}
								imageSizes={IMAGE_SIZES}
							/>
						))}
					</div>
				</article>
			))}
		</div>
	);
}

export function FashionCategoryProductsSkeleton() {
	return (
		<div className="mt-10 space-y-10 border-t border-border pt-10">
			{fashionHomeProductCategories.slice(0, 3).map((category) => (
				<div key={category.slug}>
					<div className="mb-4 h-6 w-28 animate-pulse rounded bg-secondary" />
					<div className="grid grid-cols-2 gap-1.5 sm:grid-cols-3 sm:gap-2 lg:grid-cols-5">
						{Array.from({ length: 5 }).map((_, i) => (
							<div key={i} className="aspect-[3/4] animate-pulse rounded-lg bg-secondary" />
						))}
					</div>
				</div>
			))}
		</div>
	);
}
