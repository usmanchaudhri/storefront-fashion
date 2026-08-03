"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import {
	aboveReservePct,
	containerHeat,
	formatPkr,
	formatVol,
	type BidBoxContainer,
} from "@/config/bidbox/containers";
import { channelHref } from "@/lib/channel-path";
import { useBidBoxMarket } from "./bidbox-market-context";
import { BidBoxBidPanel } from "./bidbox-bid-panel";
import { useCountdown } from "./use-countdown";
import { cn } from "@/lib/utils";

type Props = {
	container: BidBoxContainer;
	channel: string;
	featured?: boolean;
};

/**
 * Polymarket-style market card adapted for container auctions.
 * Hook = current bid (PKR) + countdown. Action = big green Place bid.
 */
export function BidBoxContainerCard({ container: seed, channel, featured = false }: Props) {
	const { getContainer, winningIds } = useBidBoxMarket();
	const container = getContainer(seed.id) ?? seed;
	const countdown = useCountdown(container.endsAt);
	const heat = containerHeat(container);
	const premium = aboveReservePct(container);
	const [bidOpen, setBidOpen] = React.useState(false);
	const canBid = (container.status === "live" || container.status === "ending-soon") && !countdown.ended;
	const detailHref = channelHref(channel, `/containers/${container.id}`);
	const isEnding = container.status === "ending-soon";
	const isLive = container.status === "live" || isEnding;
	const winning = winningIds.has(container.id);

	return (
		<>
			<article
				className={cn(
					"bidbox-market-card group relative flex flex-col overflow-hidden rounded-2xl border bg-white transition duration-200",
					"border-[#e4e7e1] hover:-translate-y-0.5 hover:border-[#c5cec0] hover:shadow-[0_12px_28px_rgba(15,20,25,0.08)]",
					featured && "ring-1 ring-[#1a7a3a]/10",
					winning && "bidbox-card-winning",
					isEnding && "border-rose-200",
				)}
			>
				{/* Featured image band */}
				{featured && (
					<Link href={detailHref} className="relative block aspect-[2.2/1] overflow-hidden bg-[#eef1ec]">
						<Image
							src={container.images[0] ?? "/fashion/best-sellers.jpg"}
							alt=""
							fill
							className="object-cover transition duration-500 group-hover:scale-[1.03]"
							sizes="(max-width: 768px) 100vw, 33vw"
						/>
						<div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent" />
						<div className="absolute left-3 top-3 flex gap-2">
							{isLive && (
								<span
									className={cn(
										"inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-bold text-white",
										isEnding ? "bg-rose-600" : "bg-[#1a7a3a]",
									)}
								>
									<span className="h-1.5 w-1.5 animate-pulse rounded-full bg-white" />
									{isEnding ? "Ending soon" : "Live"}
								</span>
							)}
							<span className="rounded-full bg-black/55 px-2.5 py-1 text-xs font-semibold text-white backdrop-blur-sm">
								Escrow
							</span>
						</div>
					</Link>
				)}

				<div className={cn("flex flex-1 flex-col p-4", featured && "sm:p-5")}>
					{/* Title row */}
					<div className="flex gap-3">
						{!featured && (
							<Link
								href={detailHref}
								className="relative h-12 w-12 shrink-0 overflow-hidden rounded-xl bg-[#eef1ec]"
							>
								<Image
									src={container.images[0] ?? "/fashion/best-sellers.jpg"}
									alt=""
									fill
									className="object-cover"
									sizes="48px"
								/>
							</Link>
						)}
						<div className="min-w-0 flex-1">
							{!featured && isLive && (
								<p
									className={cn(
										"mb-1 inline-flex items-center gap-1.5 text-xs font-bold",
										isEnding ? "text-rose-600" : "text-[#1a7a3a]",
									)}
								>
									<span
										className={cn(
											"h-1.5 w-1.5 animate-pulse rounded-full",
											isEnding ? "bg-rose-600" : "bg-[#1a7a3a]",
										)}
									/>
									{isEnding ? "Ending soon" : "Live"}
								</p>
							)}
							<Link
								href={detailHref}
								className={cn(
									"line-clamp-2 font-semibold leading-snug text-[#0f1419] transition hover:text-[#1a7a3a]",
									featured ? "text-lg" : "text-base",
								)}
							>
								{container.title}
							</Link>
							<p className="mt-1.5 text-sm text-[#3d3d3d]">
								{container.origin} · Grade {container.grade} · → Pakistan
							</p>
						</div>
					</div>

					{/* Hero metric — current bid (Polymarket “chance” analog) */}
					<div className="mt-5 flex items-end justify-between gap-3">
						<div>
							<p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#5a5a5a]">Current bid</p>
							<p
								className={cn(
									"mt-1 font-semibold tabular-nums tracking-tight text-[#0f1419]",
									featured ? "text-3xl sm:text-4xl" : "text-2xl sm:text-3xl",
								)}
							>
								{formatVol(container.currentBidPkr)}
							</p>
							<p className="mt-1 text-sm text-[#3d3d3d]">
								{container.bidCount} bids · {formatPkr(container.currentBidPkr)}
							</p>
						</div>
						<div className="text-right">
							<p
								className={cn(
									"text-lg font-semibold tabular-nums",
									countdown.urgent ? "text-rose-600" : "text-[#0f1419]",
								)}
							>
								{countdown.label}
							</p>
							<p className="mt-0.5 text-xs font-medium text-[#5a5a5a]">time left</p>
							<p className="mt-2 text-sm font-semibold text-[#0f1419]">{heat}% heat</p>
						</div>
					</div>

					{/* Heat bar */}
					<div className="bidbox-heat-track mt-3 h-1.5 overflow-hidden rounded-full bg-[#eceee9]">
						<div
							className={cn(
								"bidbox-heat-fill h-full rounded-full transition-[width] duration-500",
								isEnding
									? "bg-gradient-to-r from-amber-500 to-rose-500"
									: "bg-gradient-to-r from-[#1a7a3a] to-[#3dd68c]",
							)}
							style={{ width: `${heat}%` }}
						/>
					</div>

					{/* Polymarket-style outcome buttons */}
					<div className="mt-4 grid grid-cols-2 gap-2">
						<button
							type="button"
							disabled={!canBid}
							onClick={() => setBidOpen(true)}
							className={cn(
								"bidbox-outcome-btn flex flex-col items-start justify-center rounded-xl border px-3 py-2.5 text-left transition",
								canBid
									? "border-[#b7e4c7] bg-[#eefbf1] hover:border-[#1a7a3a] hover:bg-[#dff5e6]"
									: "cursor-not-allowed border-[#eee] bg-[#f5f5f5] opacity-60",
							)}
						>
							<span className="text-xs font-bold uppercase tracking-wide text-[#1a7a3a]">Bid</span>
							<span className="mt-0.5 text-sm font-semibold tabular-nums text-[#1a7a3a]">
								{formatVol(container.currentBidPkr + 50_000)}+
							</span>
						</button>
						<Link
							href={detailHref}
							className="bidbox-outcome-btn flex flex-col items-start justify-center rounded-xl border border-[#e8ebe6] bg-[#f7f8f6] px-3 py-2.5 text-left transition hover:border-[#c5cec0] hover:bg-[#eef1ec]"
						>
							<span className="text-xs font-bold uppercase tracking-wide text-[#3d3d3d]">Above reserve</span>
							<span className="mt-0.5 text-sm font-semibold tabular-nums text-[#0f1419]">
								{premium > 0 ? `+${premium}%` : "At reserve"}
							</span>
						</Link>
					</div>

					{/* Primary CTA — the “make a bid” magnet */}
					{canBid ? (
						<button
							type="button"
							onClick={() => setBidOpen(true)}
							className="bidbox-place-bid-btn mt-4 w-full rounded-xl bg-[#1a7a3a] px-4 py-3.5 text-sm font-bold text-white shadow-[0_4px_14px_rgba(26,122,58,0.25)] transition hover:bg-[#156b32] hover:shadow-[0_6px_18px_rgba(26,122,58,0.35)]"
						>
							Place bid now
						</button>
					) : (
						<Link
							href={detailHref}
							className="mt-4 block w-full rounded-xl border border-[#d8dcd6] px-4 py-3.5 text-center text-sm font-bold text-[#0f1419] transition hover:border-[#0f1419]"
						>
							View escrow status
						</Link>
					)}

					{winning && (
						<p className="mt-3 rounded-lg bg-[#eefbf1] px-3 py-2 text-center text-sm font-semibold text-[#1a7a3a]">
							You&apos;re winning this market
						</p>
					)}

					{featured && (
						<p className="mt-3 line-clamp-2 text-sm leading-relaxed text-[#3d3d3d]">
							<span className="font-semibold text-[#0f1419]">Escrow protected. </span>
							Funds release only after Karachi delivery + partner inspection certificate.
						</p>
					)}
				</div>
			</article>

			<BidBoxBidPanel container={container} open={bidOpen} onClose={() => setBidOpen(false)} />
		</>
	);
}
