"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import {
	containerHeat,
	formatPkr,
	formatVol,
	type BidBoxContainer,
	type ContainerStatus,
} from "@/config/bidbox/containers";
import { channelHref } from "@/lib/channel-path";
import { BidBoxMarketProvider, useBidBoxMarket } from "./bidbox-market-context";
import { BidBoxBidPanel } from "./bidbox-bid-panel";
import { useCountdown } from "./use-countdown";
import { cn } from "@/lib/utils";

const timelineSteps: { key: string; label: string }[] = [
	{ key: "listed", label: "Vendor upload" },
	{ key: "bidding", label: "Live bidding" },
	{ key: "sealed", label: "Auction sealed" },
	{ key: "transit", label: "In transit to PK" },
	{ key: "inspect", label: "Partner inspection" },
	{ key: "cert", label: "Certificate of acceptance" },
	{ key: "payout", label: "Escrow released" },
];

function statusIndex(status: ContainerStatus): number {
	if (status === "live" || status === "ending-soon") return 1;
	if (status === "inspecting") return 4;
	return 6;
}

function EscrowTimeline({ status }: { status: ContainerStatus }) {
	const active = statusIndex(status);
	return (
		<ol className="space-y-0">
			{timelineSteps.map((step, i) => {
				const done = i < active;
				const current = i === active;
				return (
					<li key={step.key} className="flex gap-3">
						<div className="flex flex-col items-center">
							<span
								className={cn(
									"mt-1 h-2.5 w-2.5 shrink-0 rounded-full border-2",
									done || current ? "border-[#1a7a3a] bg-[#1a7a3a]" : "border-[#ddd] bg-white",
								)}
							/>
							{i < timelineSteps.length - 1 && (
								<span
									className={cn(
										"mb-0 min-h-[1.25rem] w-px flex-1",
										done || current ? "bg-[#1a7a3a]/35" : "bg-[#eee]",
									)}
								/>
							)}
						</div>
						<div className="pb-5">
							<p
								className={cn(
									"text-sm",
									current ? "font-semibold text-[#0f1419]" : done ? "text-[#0f1419]" : "text-[#3d3d3d]",
								)}
							>
								{step.label}
							</p>
							{current && status === "inspecting" && step.key === "inspect" && (
								<p className="mt-1 text-xs text-amber-700">
									Inspector on site in Karachi — verifying grade & packing.
								</p>
							)}
							{current && status === "delivered" && step.key === "payout" && (
								<p className="mt-1 text-xs text-[#1a7a3a]">Certificate issued. Vendor payout complete.</p>
							)}
							{current && (status === "live" || status === "ending-soon") && step.key === "bidding" && (
								<p className="mt-1 text-xs text-[#1a7a3a]">Auction open — place your bid above.</p>
							)}
						</div>
					</li>
				);
			})}
		</ol>
	);
}

function ContainerDetailInner({ seed, channel }: { seed: BidBoxContainer; channel: string }) {
	const { getContainer, winningIds } = useBidBoxMarket();
	const container = getContainer(seed.id) ?? seed;
	const countdown = useCountdown(container.endsAt);
	const heat = containerHeat(container);
	const [bidOpen, setBidOpen] = React.useState(false);
	const [activeImage, setActiveImage] = React.useState(0);
	const canBid = (container.status === "live" || container.status === "ending-soon") && !countdown.ended;

	return (
		<div className="bidbox-detail bg-white">
			<div className="container-content py-6 sm:py-10">
				<p className="mb-4 text-sm text-[#3d3d3d]">
					<Link href={channelHref(channel, "/")} className="hover:text-[#0f1419]">
						Markets
					</Link>
					<span className="mx-2">/</span>
					<span className="text-[#0f1419]">{container.title}</span>
				</p>

				<div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:gap-10">
					<div>
						<div className="relative aspect-[4/3] overflow-hidden rounded-xl border border-[#eee] bg-[#f3f3f3]">
							<Image
								src={container.images[activeImage] ?? container.images[0]}
								alt=""
								fill
								className="object-cover"
								sizes="(max-width: 1024px) 100vw, 55vw"
								priority
							/>
						</div>
						{container.images.length > 1 && (
							<div className="mt-3 flex gap-2 overflow-x-auto">
								{container.images.map((src, i) => (
									<button
										key={src}
										type="button"
										onClick={() => setActiveImage(i)}
										className={cn(
											"relative h-16 w-20 shrink-0 overflow-hidden rounded-lg border",
											i === activeImage ? "border-[#0f1419]" : "border-[#eee]",
										)}
									>
										<Image src={src} alt="" fill className="object-cover" sizes="80px" />
									</button>
								))}
							</div>
						)}
					</div>

					<div>
						<div className="flex flex-wrap gap-1.5">
							<span className="rounded-full bg-[#f2f2f2] px-2.5 py-1 text-[0.7rem] font-medium text-[#2d2d2d]">
								{container.origin}
							</span>
							<span className="rounded-full bg-[#f2f2f2] px-2.5 py-1 text-[0.7rem] font-medium text-[#2d2d2d]">
								Grade {container.grade}
							</span>
							<span className="rounded-full bg-[#0f1419] px-2.5 py-1 text-[0.7rem] font-medium text-white">
								Escrow
							</span>
						</div>
						<h1 className="mt-3 text-2xl font-semibold tracking-tight text-[#0f1419] sm:text-3xl">
							{container.title}
						</h1>
						<p className="mt-3 text-sm leading-relaxed text-[#3d3d3d]">{container.description}</p>

						<div
							className={cn(
								"mt-6 rounded-xl border p-4",
								winningIds.has(container.id) ? "border-[#b7e4c7] bg-[#eefbf1]" : "border-[#eee] bg-[#fafafa]",
							)}
						>
							<div className="flex flex-wrap items-end justify-between gap-3">
								<div>
									<p className="text-[0.7rem] text-[#3d3d3d]">Current bid</p>
									<p className="text-3xl font-semibold tabular-nums text-[#0f1419]">
										{formatPkr(container.currentBidPkr)}
									</p>
									<p className="mt-1 text-xs text-[#3d3d3d]">
										{formatVol(container.currentBidPkr)} Vol · Reserve {formatPkr(container.reservePricePkr)}{" "}
										· {container.bidCount} bids
									</p>
								</div>
								<div className="text-right">
									<p className="text-3xl font-semibold tabular-nums text-[#0f1419]">{heat}%</p>
									<p className="text-[0.65rem] text-[#3d3d3d]">heat</p>
									<p
										className={cn(
											"mt-1 text-sm font-medium",
											countdown.urgent ? "text-[#c23b3b]" : "text-[#2d2d2d]",
										)}
									>
										{countdown.label}
									</p>
								</div>
							</div>
							<div className="mt-3 h-1.5 overflow-hidden rounded-full bg-[#e8e8e8]">
								<div
									className="h-full rounded-full bg-[#1a7a3a] transition-[width] duration-500"
									style={{ width: `${heat}%` }}
								/>
							</div>
							{canBid ? (
								<button
									type="button"
									onClick={() => setBidOpen(true)}
									className="mt-4 w-full rounded-xl bg-[#1a7a3a] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#156b32]"
								>
									Place bid
								</button>
							) : (
								<p className="mt-4 text-sm text-[#3d3d3d]">Bidding closed — see escrow timeline below.</p>
							)}
						</div>

						<table className="mt-6 w-full text-sm">
							<tbody className="divide-y divide-[#eee] border-y border-[#eee]">
								{(
									[
										["Vendor", container.vendor],
										["Origin", container.origin],
										["Grade", container.grade],
										["Packing", container.packing],
										["Est. pieces", container.piecesEstimate.toLocaleString("en-PK")],
										["Destination", container.destination],
										["Category", container.category],
									] as const
								).map(([label, value]) => (
									<tr key={label}>
										<th className="w-1/3 py-2.5 pr-3 text-left text-[0.7rem] font-medium text-[#3d3d3d]">
											{label}
										</th>
										<td className="py-2.5 text-[#0f1419]">{value}</td>
									</tr>
								))}
							</tbody>
						</table>
					</div>
				</div>

				<section className="mt-12 border-t border-[#eee] pt-10 sm:mt-14">
					<h2 className="text-xl font-semibold text-[#0f1419]">Escrow & inspection timeline</h2>
					<p className="mt-2 max-w-2xl text-sm text-[#3d3d3d]">
						Winning funds stay with BidBox until the container arrives in Pakistan and a third-party inspector
						issues a certificate of acceptance.
					</p>
					<div className="mt-8 max-w-md">
						<EscrowTimeline status={container.status} />
					</div>
				</section>
			</div>

			<BidBoxBidPanel container={container} open={bidOpen} onClose={() => setBidOpen(false)} />
		</div>
	);
}

type DetailProps = {
	container: BidBoxContainer;
	channel: string;
};

export function BidBoxContainerDetail({ container, channel }: DetailProps) {
	return (
		<BidBoxMarketProvider>
			<ContainerDetailInner seed={container} channel={channel} />
		</BidBoxMarketProvider>
	);
}
