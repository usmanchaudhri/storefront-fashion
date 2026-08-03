"use client";

import { bidboxRecentBids, formatVol } from "@/config/bidbox/containers";

/** Live activity strip — social proof that markets are moving. */
export function BidBoxLiveTicker() {
	const items = [...bidboxRecentBids, ...bidboxRecentBids];

	return (
		<div className="bidbox-ticker border-b border-[#e8ebe6] bg-[#0f1419]" aria-label="Recent bids">
			<div className="container-content flex items-center gap-4 overflow-hidden py-3">
				<span className="shrink-0 rounded-md bg-[#1a7a3a] px-2.5 py-1 text-xs font-bold uppercase tracking-wider text-white">
					Live
				</span>
				<div className="min-w-0 flex-1 overflow-hidden">
					<div className="bidbox-ticker-track flex w-max gap-8">
						{items.map((bid, i) => (
							<span
								key={`${bid.containerId}-${i}`}
								className="flex shrink-0 items-center gap-2.5 text-sm text-white/80"
							>
								<span className="inline-flex h-1.5 w-1.5 animate-pulse rounded-full bg-[#3dd68c]" />
								<span className="font-medium text-white">{bid.bidder}</span>
								<span className="text-white/50">bid</span>
								<span className="font-semibold tabular-nums text-[#3dd68c]">{formatVol(bid.amountPkr)}</span>
								<span className="text-white/40">{bid.ago} ago</span>
							</span>
						))}
					</div>
				</div>
			</div>
		</div>
	);
}
