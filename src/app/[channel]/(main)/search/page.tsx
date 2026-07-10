import { Suspense } from "react";
import { notFound, redirect } from "next/navigation";
import { searchProducts } from "@/lib/search";
import { Pagination } from "@/ui/components/pagination";
import { SearchSort } from "./search-sort";
import { channelHref } from "@/lib/channel-path";
import { FashionSearchResults } from "@/ui/components/themes/fashion/search/fashion-search-results";
import { FashionSearchEmpty } from "@/ui/components/themes/fashion/search/fashion-search-empty";

export const metadata = {
	title: "Search products · Saleor Storefront example",
	description: "Search products in Saleor Storefront example",
};

type SearchParams = {
	query?: string | string[];
	cursor?: string | string[];
	direction?: string | string[];
	sort?: string | string[];
};

export default function Page(props: {
	searchParams: Promise<SearchParams>;
	params: Promise<{ channel: string }>;
}) {
	return (
		<section className="mx-auto w-full max-w-7xl px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
			<Suspense fallback={<SearchSkeleton />}>
				<SearchContent searchParams={props.searchParams} params={props.params} />
			</Suspense>
		</section>
	);
}

async function SearchContent({
	searchParams: searchParamsPromise,
	params: paramsPromise,
}: {
	searchParams: Promise<SearchParams>;
	params: Promise<{ channel: string }>;
}) {
	const [searchParams, params] = await Promise.all([searchParamsPromise, paramsPromise]);

	const queryParam = searchParams.query;
	if (!queryParam) {
		notFound();
	}

	const query = Array.isArray(queryParam) ? queryParam.find((v) => v.length > 0) : queryParam;

	if (!query) {
		notFound();
	}

	if (Array.isArray(queryParam)) {
		redirect(`${channelHref(params.channel, "/search")}?query=${encodeURIComponent(query)}`);
	}

	const cursor = Array.isArray(searchParams.cursor) ? searchParams.cursor[0] : searchParams.cursor;
	const direction = searchParams.direction === "backward" ? "backward" : "forward";

	const sortParam = Array.isArray(searchParams.sort) ? searchParams.sort[0] : searchParams.sort;
	const sortBy = ["relevance", "price-asc", "price-desc", "name", "newest"].includes(sortParam || "")
		? (sortParam as "relevance" | "price-asc" | "price-desc" | "name" | "newest")
		: "relevance";

	const result = await searchProducts({
		query,
		channel: params.channel,
		limit: 20,
		cursor,
		direction,
		sortBy,
	});

	const { products, pagination } = result;

	if (pagination.totalCount === 0) {
		return <FashionSearchEmpty query={query} channel={params.channel} />;
	}

	return (
		<div className="fashion-search-page">
			<div className="mb-6 flex flex-col gap-3 border-b border-border pb-5 sm:mb-8 sm:flex-row sm:items-end sm:justify-between">
				<div>
					<p className="font-nav text-[0.6875rem] font-medium uppercase tracking-[0.14em] text-muted-foreground">
						Search
					</p>
					<h1 className="mt-1 font-display text-xl font-medium italic text-foreground sm:text-2xl">
						&ldquo;{query}&rdquo;
					</h1>
					<p className="mt-1 text-xs text-muted-foreground">
						{pagination.totalCount} {pagination.totalCount === 1 ? "piece" : "pieces"} found
					</p>
				</div>
				<SearchSort />
			</div>

			<FashionSearchResults products={products} channel={params.channel} />

			{(pagination.hasNextPage || pagination.hasPreviousPage) && (
				<div className="fashion-pagination pt-10">
					<Pagination
						pageInfo={{
							hasNextPage: pagination.hasNextPage ?? false,
							hasPreviousPage: pagination.hasPreviousPage ?? false,
							startCursor: pagination.prevCursor,
							endCursor: pagination.nextCursor,
						}}
					/>
				</div>
			)}
		</div>
	);
}

function SearchSkeleton() {
	return (
		<div className="animate-skeleton-delayed opacity-0">
			<div className="mb-6 border-b border-border pb-5">
				<div className="h-3 w-16 animate-pulse rounded bg-secondary" />
				<div className="mt-2 h-7 w-48 animate-pulse rounded bg-secondary" />
				<div className="mt-2 h-3 w-24 animate-pulse rounded bg-secondary" />
			</div>
			<div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4 lg:gap-5 xl:grid-cols-5">
				{Array.from({ length: 10 }).map((_, i) => (
					<div key={i} className="space-y-2.5">
						<div className="aspect-[3/4] animate-pulse rounded-sm bg-secondary" />
						<div className="h-3 w-3/4 animate-pulse rounded bg-secondary" />
						<div className="h-3 w-1/3 animate-pulse rounded bg-secondary" />
					</div>
				))}
			</div>
		</div>
	);
}
