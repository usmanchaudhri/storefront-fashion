import { ArrowUpRight } from "lucide-react";
import { ProductListByCollectionDocument } from "@/gql/graphql";
import { fashionFeaturedCollection } from "@/config/themes/fashion/home-sections";
import { fashionPlaceholderProducts } from "@/config/themes/fashion/home-product-placeholders";
import { CACHE_PROFILES, applyCacheProfile } from "@/lib/cache-manifest";
import { executePublicGraphQL } from "@/lib/graphql";
import { channelHref } from "@/lib/channel-path";
import { hasDiscountInPriceRange } from "@/lib/pricing";
import { LinkWithChannel } from "@/ui/atoms/link-with-channel";
import { transformToFashionProductCard } from "../plp/fashion-product-utils";
import { FashionProductCard, type FashionProductCardData } from "./fashion-product-card";

const IMAGE_SIZES = "(max-width: 640px) 45vw, (max-width: 1024px) 30vw, 18vw";

function placeholderCards(channel: string): FashionProductCardData[] {
	const pool = Object.values(fashionPlaceholderProducts).flat();
	return pool.slice(0, fashionFeaturedCollection.productCount).map((p) => ({
		id: p.id,
		name: p.name,
		href: channelHref(channel, fashionFeaturedCollection.href),
		price: p.price,
		currency: p.currency,
		image: p.image,
		imageAlt: p.imageAlt,
		condition: p.condition,
	}));
}

async function fetchFeaturedProducts(channel: string): Promise<FashionProductCardData[]> {
	"use cache";
	applyCacheProfile(CACHE_PROFILES.collections, `fashion-featured:${channel}`);

	const result = await executePublicGraphQL(ProductListByCollectionDocument, {
		variables: {
			slug: fashionFeaturedCollection.slug,
			channel,
			first: fashionFeaturedCollection.productCount,
		},
		revalidate: 300,
	});

	if (!result.ok) {
		return [];
	}

	const nodes = result.data.collection?.products?.edges.map(({ node }) => node) ?? [];
	if (nodes.length === 0) {
		return [];
	}

	return nodes.map((node) => {
		const card = transformToFashionProductCard(node, channel);
		const isSale = hasDiscountInPriceRange(node.pricing?.priceRange, node.pricing?.priceRangeUndiscounted);
		if (isSale && !card.condition) {
			card.condition = "Sale";
		}
		return card;
	});
}

export async function FashionFeaturedRow({ channel }: { channel: string }) {
	const fromApi = await fetchFeaturedProducts(channel);
	const products = fromApi.length > 0 ? fromApi : placeholderCards(channel);

	if (products.length === 0) {
		return null;
	}

	const section = fashionFeaturedCollection;

	return (
		<section className="border-t border-border bg-card py-section-sm" aria-label="Editor's picks">
			<div className="container-content">
				<div className="mb-6 flex items-end justify-between gap-4">
					<div>
						<p className="font-nav text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground">
							{section.subtitle}
						</p>
						<h2 className="mt-1 font-display text-xl font-semibold italic tracking-tight text-foreground sm:text-2xl lg:text-3xl">
							{section.title}
						</h2>
					</div>
					<LinkWithChannel
						href={section.href}
						channel={channel}
						prefetch={false}
						className="hidden items-center gap-1 text-sm font-medium text-foreground transition-colors hover:text-brand-orange-dark sm:inline-flex"
					>
						View all
						<ArrowUpRight className="h-4 w-4" aria-hidden />
					</LinkWithChannel>
				</div>

				<div className="grid grid-cols-2 gap-1.5 sm:grid-cols-3 sm:gap-2 lg:grid-cols-4 xl:grid-cols-5">
					{products.map((product, index) => (
						<FashionProductCard
							key={product.id}
							product={product}
							channel={channel}
							priority={index < 2}
							imageSizes={IMAGE_SIZES}
						/>
					))}
				</div>
			</div>
		</section>
	);
}

export function FashionFeaturedRowSkeleton() {
	return (
		<div className="border-t border-border bg-card py-section-sm">
			<div className="container-content">
				<div className="mb-6 h-8 w-40 animate-pulse rounded bg-secondary" />
				<div className="grid grid-cols-2 gap-1.5 sm:grid-cols-3 sm:gap-2 lg:grid-cols-4 xl:grid-cols-5">
					{Array.from({ length: 5 }).map((_, i) => (
						<div key={i} className="aspect-[3/4] animate-pulse rounded-sm bg-secondary" />
					))}
				</div>
			</div>
		</div>
	);
}
