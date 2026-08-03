"use client";

import * as React from "react";
import {
	bidboxTopics,
	matchesBidBoxTopic,
	type BidBoxContainer,
	type BidBoxTopic,
} from "@/config/bidbox/containers";
import { useBidBoxMarket } from "./bidbox-market-context";
import { BidBoxContainerCard } from "./bidbox-container-card";
import { cn } from "@/lib/utils";

type Props = {
	channel: string;
};

type SortMode = "heat" | "volume" | "ending";

export function BidBoxMarketGrid({ channel }: Props) {
	const { containers } = useBidBoxMarket();
	const [topic, setTopic] = React.useState<BidBoxTopic>("All");
	const [sort, setSort] = React.useState<SortMode>("heat");
	const [activeOnly, setActiveOnly] = React.useState(false);

	const liveCount = containers.filter((c) => c.status === "live" || c.status === "ending-soon").length;

	const filtered = React.useMemo(() => {
		return containers.filter((c) => {
			if (!matchesBidBoxTopic(c, topic)) return false;
			if (activeOnly && c.status !== "live" && c.status !== "ending-soon") return false;
			return true;
		});
	}, [containers, topic, activeOnly]);

	const sorted = React.useMemo(() => {
		const list = [...filtered];
		if (sort === "volume") {
			list.sort((a, b) => b.currentBidPkr * b.bidCount - a.currentBidPkr * a.bidCount);
		} else if (sort === "ending") {
			list.sort((a, b) => Date.parse(a.endsAt) - Date.parse(b.endsAt));
		} else {
			const rank = (s: BidBoxContainer["status"]) =>
				s === "ending-soon" ? 0 : s === "live" ? 1 : s === "inspecting" ? 2 : 3;
			list.sort((a, b) => {
				const byStatus = rank(a.status) - rank(b.status);
				if (byStatus !== 0) return byStatus;
				return b.bidCount - a.bidCount;
			});
		}
		return list;
	}, [filtered, sort]);

	const featured = React.useMemo(() => {
		return [...containers]
			.filter((c) => c.status === "live" || c.status === "ending-soon")
			.sort((a, b) => b.bidCount - a.bidCount)
			.slice(0, 3);
	}, [containers]);

	const featuredIds = new Set(featured.map((c) => c.id));
	const showFeatured = topic === "All" && !activeOnly;
	const allGrid = showFeatured && sort === "heat" ? sorted.filter((c) => !featuredIds.has(c.id)) : sorted;

	return (
		<div className="bidbox-markets">
			{/* Topic chips — Polymarket-style discovery */}
			<div className="sticky top-[var(--header-height)] z-30 border-b border-[#e8ebe6] bg-white/95 backdrop-blur-md">
				<div className="container-content">
					<div className="bidbox-topic-rail -mx-1 flex gap-2 overflow-x-auto px-1 py-3.5">
						{bidboxTopics.map((t) => (
							<button
								key={t}
								type="button"
								onClick={() => setTopic(t)}
								className={cn(
									"shrink-0 rounded-full px-4 py-2 text-sm font-semibold transition",
									topic === t
										? "bg-[#0f1419] text-white shadow-sm"
										: "bg-[#eef1ec] text-[#2d2d2d] hover:bg-[#e2e7df] hover:text-[#0f1419]",
								)}
							>
								{t}
							</button>
						))}
					</div>
				</div>
			</div>

			<div className="container-content py-8 sm:py-12">
				{showFeatured && (
					<section className="mb-12 sm:mb-14" aria-labelledby="bidbox-featured-heading">
						<div className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
							<div>
								<p className="text-sm font-semibold text-[#1a7a3a]">{liveCount} markets open</p>
								<h2
									id="bidbox-featured-heading"
									className="mt-1 text-2xl font-semibold tracking-tight text-[#0f1419] sm:text-3xl"
								>
									Featured markets
								</h2>
							</div>
							<p className="max-w-sm text-sm leading-relaxed text-[#3d3d3d]">
								Hottest containers right now — tap{" "}
								<span className="font-semibold text-[#1a7a3a]">Place bid now</span> to jump in.
							</p>
						</div>
						<div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
							{featured.map((c) => (
								<BidBoxContainerCard key={`feat-${c.id}`} container={c} channel={channel} featured />
							))}
						</div>
					</section>
				)}

				<section id="markets" className="scroll-mt-28" aria-labelledby="bidbox-all-heading">
					<div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
						<div>
							<h2
								id="bidbox-all-heading"
								className="text-2xl font-semibold tracking-tight text-[#0f1419] sm:text-3xl"
							>
								{topic === "All" ? "All markets" : topic}
							</h2>
							<p className="mt-1 text-sm text-[#3d3d3d]">
								{allGrid.length} container{allGrid.length === 1 ? "" : "s"} · bid in PKR · escrow protected
							</p>
						</div>
						<div className="flex flex-wrap items-center gap-2">
							{(
								[
									{ id: "heat" as const, label: "Heat" },
									{ id: "volume" as const, label: "Volume" },
									{ id: "ending" as const, label: "Ending soon" },
								] as const
							).map((s) => (
								<button
									key={s.id}
									type="button"
									onClick={() => setSort(s.id)}
									className={cn(
										"rounded-full px-3.5 py-1.5 text-sm font-semibold transition",
										sort === s.id
											? "bg-[#0f1419] text-white"
											: "bg-transparent text-[#3d3d3d] hover:bg-[#eef1ec] hover:text-[#0f1419]",
									)}
								>
									{s.label}
								</button>
							))}
							<button
								type="button"
								onClick={() => setActiveOnly((v) => !v)}
								className={cn(
									"rounded-full border px-3.5 py-1.5 text-sm font-semibold transition",
									activeOnly
										? "border-[#1a7a3a] bg-[#eefbf1] text-[#1a7a3a]"
										: "border-[#d8dcd6] text-[#3d3d3d] hover:border-[#0f1419] hover:text-[#0f1419]",
								)}
							>
								Active only
							</button>
						</div>
					</div>

					{allGrid.length === 0 ? (
						<p className="rounded-2xl border border-dashed border-[#d8dcd6] bg-white px-4 py-16 text-center text-base text-[#3d3d3d]">
							No markets match these filters. Try another topic.
						</p>
					) : (
						<div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6 xl:grid-cols-4">
							{allGrid.map((c) => (
								<BidBoxContainerCard key={c.id} container={c} channel={channel} />
							))}
						</div>
					)}
				</section>
			</div>
		</div>
	);
}
