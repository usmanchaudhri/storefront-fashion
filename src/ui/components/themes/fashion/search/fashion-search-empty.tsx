import Link from "next/link";
import { Search } from "lucide-react";
import { channelHref } from "@/lib/channel-path";

type Props = {
	query: string;
	channel: string;
};

export function FashionSearchEmpty({ query, channel }: Props) {
	return (
		<div className="flex flex-col items-center justify-center px-4 py-16 text-center sm:py-20">
			<div className="mb-5 flex h-14 w-14 items-center justify-center rounded-sm border border-border bg-secondary">
				<Search className="h-6 w-6 text-muted-foreground" aria-hidden />
			</div>
			<h1 className="font-display text-xl font-medium italic text-foreground sm:text-2xl">
				No results for &ldquo;{query}&rdquo;
			</h1>
			<p className="mt-2 max-w-md text-sm text-muted-foreground">
				Try another search term, or browse our curated pre-loved collection.
			</p>
			<div className="mt-8 flex flex-col gap-2 sm:flex-row sm:gap-3">
				<Link
					href={channelHref(channel, "/products")}
					className="inline-flex items-center justify-center rounded-sm bg-primary px-5 py-2.5 font-nav text-[0.6875rem] font-medium uppercase tracking-wide text-primary-foreground transition-opacity hover:opacity-90"
				>
					Browse all pieces
				</Link>
				<Link
					href={channelHref(channel, "/")}
					className="inline-flex items-center justify-center rounded-sm border border-border bg-background px-5 py-2.5 font-nav text-[0.6875rem] font-medium uppercase tracking-wide text-foreground transition-colors hover:bg-secondary"
				>
					Back to home
				</Link>
			</div>
		</div>
	);
}
