import { ArrowUpRight } from "lucide-react";
import { ProductListPaginatedDocument, ProductOrderField, OrderDirection } from "@/gql/graphql";
import { fashionTrendingSection } from "@/config/themes/fashion/home-sections";
import { fashionPlaceholderProducts } from "@/config/themes/fashion/home-product-placeholders";
import { CACHE_PROFILES, applyCacheProfile } from "@/lib/cache-manifest";
import { executePublicGraphQL } from "@/lib/graphql";
import { channelHref } from "@/lib/channel-path";
import { LinkWithChannel } from "@/ui/atoms/link-with-channel";
import { transformToFashionProductCard } from "../plp/fashion-product-utils";
import { FashionProductCard, type FashionProductCardData } from "./fashion-product-card";

const IMAGE_SIZES = "(max-width: 640px) 45vw, (max-width: 1024px) 30vw, 18vw";

function placeholderCards(channel: string): FashionProductCardData[] {
	const pool = Object.values(fashionPlaceholderProducts).flat().reverse();
	return pool.slice(0, fashionTrendingSection.productCount).map((p) => ({
		id: `trend-${p.id}`,
		name: p.name,
		href: channelHref(channel, fashionTrendingSection.href),
		price: p.price,
		currency: p.currency,
		image: p.image,
		imageAlt: p.imageAlt,
		condition: "New arrival",
	}));
}

async function fetchTrendingProducts(channel: string): Promise<FashionProductCardData[]> {
	"use cache";
	applyCacheProfile(CACHE_PROFILES.products, `fashion-trending:${channel}`);

	const result = await executePublicGraphQL(ProductListPaginatedDocument, {
		variables: {
			channel,
			first: fashionTrendingSection.productCount,
			sortBy: { field: ProductOrderField.CreatedAt, direction: OrderDirection.Desc },
		},
		revalidate: 300,
	});

	if (!result.ok || !result.data.products) {
		return [];
	}

	const nodes = result.data.products.edges.map(({ node }) => node);
	if (nodes.length === 0) {
		return [];
	}

	return nodes.map((node) => {
		const card = transformToFashionProductCard(node, channel);
		if (!card.condition) {
			card.condition = "New arrival";
		}
		return card;
	});
}

export async function FashionTrendingRow({ channel }: { channel: string }) {
	const fromApi = await fetchTrendingProducts(channel);
	const products = fromApi.length > 0 ? fromApi : placeholderCards(channel);

	if (products.length === 0) {
		return null;
	}

	const section = fashionTrendingSection;

	return (
		<section className="border-t border-border bg-background py-section-sm" aria-label="This week's finds">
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

				<div className="-mx-4 flex gap-1.5 overflow-x-auto px-4 pb-2 sm:mx-0 sm:grid sm:grid-cols-3 sm:gap-2 sm:overflow-visible sm:px-0 lg:grid-cols-4 xl:grid-cols-5">
					{products.map((product, index) => (
						<div key={product.id} className="w-[42vw] shrink-0 sm:w-auto">
							<FashionProductCard
								product={product}
								channel={channel}
								priority={index < 2}
								imageSizes={IMAGE_SIZES}
							/>
						</div>
					))}
				</div>
			</div>
		</section>
	);
}
