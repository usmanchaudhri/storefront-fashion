import { ArrowUpRight } from "lucide-react";
import { ProductListByCategoryDocument } from "@/gql/graphql";
import { CACHE_PROFILES, applyCacheProfile } from "@/lib/cache-manifest";
import { executePublicGraphQL } from "@/lib/graphql";
import { channelHref } from "@/lib/channel-path";
import { LinkWithChannel } from "@/ui/atoms/link-with-channel";
import { transformToFashionProductCard } from "../plp/fashion-product-utils";
import { FashionProductCard } from "../home/fashion-product-card";
import { fashionPlaceholderProducts } from "@/config/themes/fashion/home-product-placeholders";

const RELATED_COUNT = 8;
const IMAGE_SIZES = "(max-width: 640px) 45vw, (max-width: 1024px) 30vw, 18vw";

type Props = {
	channel: string;
	categorySlug: string;
	categoryName: string;
	excludeProductId: string;
};

async function fetchRelatedProducts(categorySlug: string, channel: string, excludeProductId: string) {
	"use cache";
	applyCacheProfile(CACHE_PROFILES.categories, `fashion-related:${categorySlug}:${channel}`);

	const result = await executePublicGraphQL(ProductListByCategoryDocument, {
		variables: { slug: categorySlug, channel, first: RELATED_COUNT + 4 },
		revalidate: 300,
	});

	if (!result.ok) {
		return [];
	}

	return (
		result.data.category?.products?.edges
			.map(({ node }) => node)
			.filter((node) => node.id !== excludeProductId)
			.slice(0, RELATED_COUNT) ?? []
	);
}

function placeholderRelated(channel: string, categoryHref: string) {
	const pool = Object.values(fashionPlaceholderProducts).flat();
	return pool.slice(0, RELATED_COUNT).map((p) => ({
		id: `rel-${p.id}`,
		name: p.name,
		href: channelHref(channel, categoryHref),
		price: p.price,
		currency: p.currency,
		image: p.image,
		imageAlt: p.imageAlt,
		condition: p.condition,
	}));
}

export async function FashionRelatedProducts({
	channel,
	categorySlug,
	categoryName,
	excludeProductId,
}: Props) {
	const categoryHref = `/categories/${categorySlug}`;
	const fromApi = await fetchRelatedProducts(categorySlug, channel, excludeProductId);

	const products =
		fromApi.length > 0
			? fromApi.map((node) => transformToFashionProductCard(node, channel))
			: placeholderRelated(channel, categoryHref);

	if (products.length === 0) {
		return null;
	}

	return (
		<section className="border-t border-border pt-10" aria-label="You might also like">
			<div className="mb-6 flex items-end justify-between gap-4">
				<div>
					<p className="font-nav text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground">
						More from {categoryName}
					</p>
					<h2 className="mt-1 font-display text-base font-semibold italic tracking-tight text-foreground sm:text-lg">
						You might also like
					</h2>
				</div>
				<LinkWithChannel
					href={categoryHref}
					channel={channel}
					prefetch={false}
					className="hidden items-center gap-1 text-sm font-medium text-foreground transition-colors hover:text-brand-orange-dark sm:inline-flex"
				>
					Shop category
					<ArrowUpRight className="h-4 w-4" aria-hidden />
				</LinkWithChannel>
			</div>

			<div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4 xl:grid-cols-5">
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
		</section>
	);
}
