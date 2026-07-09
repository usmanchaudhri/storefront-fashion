"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { Search } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import type { SearchProduct, SearchResult } from "@/lib/search";
import { channelHref } from "@/lib/channel-path";
import { localeConfig } from "@/config/locale";
import { cn } from "@/lib/utils";

type Props = {
	channel: string;
	className?: string;
	compact?: boolean;
};

function formatPrice(amount: number, currency: string) {
	return new Intl.NumberFormat(localeConfig.default, {
		style: "currency",
		currency,
	}).format(amount);
}

export function FashionSearchAutocomplete({ channel, className, compact = false }: Props) {
	const router = useRouter();
	const [query, setQuery] = useState("");
	const [results, setResults] = useState<SearchProduct[]>([]);
	const [isOpen, setIsOpen] = useState(false);
	const [isLoading, setIsLoading] = useState(false);
	const containerRef = useRef<HTMLDivElement>(null);
	const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);

	const fetchSuggestions = useCallback(
		async (searchQuery: string) => {
			if (searchQuery.trim().length < 2) {
				setResults([]);
				setIsOpen(false);
				return;
			}

			setIsLoading(true);
			try {
				const params = new URLSearchParams({
					q: searchQuery.trim(),
					channel,
				});
				const response = await fetch(`/api/search?${params.toString()}`);
				if (!response.ok) {
					setResults([]);
					return;
				}
				const data = (await response.json()) as SearchResult;
				setResults(data.products.slice(0, 6));
				setIsOpen(true);
			} catch {
				setResults([]);
			} finally {
				setIsLoading(false);
			}
		},
		[channel],
	);

	useEffect(() => {
		if (debounceRef.current) {
			clearTimeout(debounceRef.current);
		}

		debounceRef.current = setTimeout(() => {
			void fetchSuggestions(query);
		}, 280);

		return () => {
			if (debounceRef.current) {
				clearTimeout(debounceRef.current);
			}
		};
	}, [query, fetchSuggestions]);

	useEffect(() => {
		function handleClickOutside(event: MouseEvent) {
			if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
				setIsOpen(false);
			}
		}

		document.addEventListener("mousedown", handleClickOutside);
		return () => document.removeEventListener("mousedown", handleClickOutside);
	}, []);

	function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
		event.preventDefault();
		const trimmed = query.trim();
		if (trimmed.length === 0) return;
		setIsOpen(false);
		router.push(`${channelHref(channel, "/search")}?query=${encodeURIComponent(trimmed)}`);
	}

	function goToSearch() {
		const trimmed = query.trim();
		if (trimmed.length === 0) return;
		setIsOpen(false);
		router.push(`${channelHref(channel, "/search")}?query=${encodeURIComponent(trimmed)}`);
	}

	return (
		<div ref={containerRef} className={cn("relative", className)}>
			<form onSubmit={handleSubmit} className="group relative w-full">
				<label className="relative block">
					<span className="sr-only">Search for products</span>
					<span className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
						<Search
							className="h-3.5 w-3.5 text-muted-foreground transition-colors group-focus-within:text-foreground"
							aria-hidden
						/>
					</span>
					<input
						type="search"
						name="search"
						value={query}
						onChange={(e) => setQuery(e.target.value)}
						onFocus={() => {
							if (results.length > 0) setIsOpen(true);
						}}
						placeholder="Search pre-loved pieces..."
						autoComplete="off"
						className={cn(
							"h-9 w-full rounded-sm border border-border bg-secondary py-2 pl-9 pr-3 text-xs text-foreground transition-all",
							"placeholder:text-muted-foreground focus:border-brand-orange-dark focus:bg-card focus:outline-none focus:ring-1 focus:ring-ring",
							compact && "sm:text-xs",
						)}
					/>
				</label>
			</form>

			{isOpen && (results.length > 0 || isLoading || query.trim().length >= 2) ? (
				<div className="absolute left-0 right-0 top-[calc(100%+0.35rem)] z-50 overflow-hidden rounded-sm border border-border bg-card shadow-lg">
					{isLoading ? (
						<p className="px-3 py-3 font-nav text-[0.6875rem] uppercase tracking-wide text-muted-foreground">
							Searching...
						</p>
					) : results.length > 0 ? (
						<ul className="max-h-[min(24rem,70vh)] divide-y divide-border overflow-y-auto">
							{results.map((product) => (
								<li key={product.id}>
									<Link
										href={channelHref(channel, `/products/${product.slug}`)}
										onClick={() => setIsOpen(false)}
										className="flex items-center gap-3 px-3 py-2.5 transition-colors hover:bg-secondary"
									>
										<div className="relative h-12 w-10 shrink-0 overflow-hidden rounded-sm border border-border bg-secondary">
											{product.thumbnailUrl ? (
												<Image
													src={product.thumbnailUrl}
													alt={product.thumbnailAlt || product.name}
													fill
													className="object-cover"
													sizes="40px"
												/>
											) : null}
										</div>
										<div className="min-w-0 flex-1">
											{product.categoryName ? (
												<p className="font-nav text-[0.6rem] uppercase tracking-wide text-muted-foreground">
													{product.categoryName}
												</p>
											) : null}
											<p className="line-clamp-1 font-display text-xs text-foreground">{product.name}</p>
											<p className="text-[0.6875rem] font-semibold tabular-nums text-foreground">
												{formatPrice(product.price, product.currency)}
											</p>
										</div>
									</Link>
								</li>
							))}
						</ul>
					) : (
						<p className="px-3 py-3 text-xs text-muted-foreground">No matches yet. Try another term.</p>
					)}

					{query.trim().length >= 2 ? (
						<div className="bg-secondary/40 border-t border-border px-3 py-2">
							<button
								type="button"
								onClick={goToSearch}
								className="w-full text-left font-nav text-[0.6875rem] font-medium uppercase tracking-wide text-brand-orange-dark transition-colors hover:text-brand-orange"
							>
								View all results for &ldquo;{query.trim()}&rdquo;
							</button>
						</div>
					) : null}
				</div>
			) : null}
		</div>
	);
}
