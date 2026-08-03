"use client";

import * as React from "react";
import { X, ShieldCheck, Trophy, Flame } from "lucide-react";
import { containerHeat, formatPkr, formatVol, type BidBoxContainer } from "@/config/bidbox/containers";
import { useBidBoxMarket } from "./bidbox-market-context";
import { useCountdown } from "./use-countdown";
import { cn } from "@/lib/utils";

type Props = {
	container: BidBoxContainer;
	open: boolean;
	onClose: () => void;
};

export function BidBoxBidPanel({ container: initial, open, onClose }: Props) {
	const { placeBid, applyRivalBid, getContainer, leaders, winningIds } = useBidBoxMarket();
	const container = getContainer(initial.id) ?? initial;
	const countdown = useCountdown(container.endsAt);
	const board = leaders[container.id] ?? [];
	const isWinning = winningIds.has(container.id);
	const canBid = container.status === "live" || container.status === "ending-soon";
	const heat = containerHeat(container);

	const minNext = container.currentBidPkr + 50_000;
	const [amount, setAmount] = React.useState(String(minNext));
	const [error, setError] = React.useState<string | null>(null);
	const [pulse, setPulse] = React.useState(false);
	const [celebrating, setCelebrating] = React.useState(false);

	React.useEffect(() => {
		if (open) {
			setAmount(String(container.currentBidPkr + 50_000));
			setError(null);
		}
	}, [open, container.currentBidPkr]);

	React.useEffect(() => {
		if (!open || !canBid) return;
		const id = window.setInterval(() => {
			if (Math.random() > 0.5) return;
			const current = getContainer(container.id);
			if (!current) return;
			const bump = 25_000 + Math.floor(Math.random() * 4) * 25_000;
			applyRivalBid(container.id, current.currentBidPkr + bump);
			setPulse(true);
			window.setTimeout(() => setPulse(false), 600);
		}, 9000);
		return () => window.clearInterval(id);
	}, [open, canBid, container.id, applyRivalBid, getContainer]);

	if (!open) return null;

	const submit = (e: React.FormEvent) => {
		e.preventDefault();
		const value = Number(amount.replace(/,/g, ""));
		if (!Number.isFinite(value)) {
			setError("Enter a valid bid amount.");
			return;
		}
		const result = placeBid(container.id, value);
		if (!result.ok) {
			setError(result.error);
			return;
		}
		setError(null);
		setPulse(true);
		setCelebrating(true);
		window.setTimeout(() => setPulse(false), 700);
		window.setTimeout(() => setCelebrating(false), 2200);
	};

	return (
		<div
			className="fixed inset-0 z-50 flex items-end justify-center sm:items-center"
			role="dialog"
			aria-modal
			aria-labelledby="bidbox-bid-title"
		>
			<button
				type="button"
				className="absolute inset-0 bg-black/40"
				aria-label="Close bid panel"
				onClick={onClose}
			/>
			<div
				className={cn(
					"bidbox-bid-panel relative z-10 flex max-h-[92vh] w-full max-w-md flex-col overflow-hidden rounded-t-2xl border border-[#e5e5e5] bg-white shadow-2xl sm:rounded-2xl",
					pulse && "bidbox-bid-pulse",
				)}
			>
				<div className="flex items-start justify-between gap-3 border-b border-[#eee] px-4 py-3.5">
					<div className="min-w-0">
						<p className="text-[0.7rem] text-[#3d3d3d]">
							{container.origin} · Grade {container.grade} · → Pakistan
						</p>
						<h2 id="bidbox-bid-title" className="mt-1 text-base font-semibold leading-snug text-[#0f1419]">
							{container.title}
						</h2>
					</div>
					<button
						type="button"
						onClick={onClose}
						className="rounded-full p-1.5 text-[#3d3d3d] hover:bg-[#f2f2f2] hover:text-[#0f1419]"
						aria-label="Close"
					>
						<X className="h-4 w-4" />
					</button>
				</div>

				<div className="space-y-4 overflow-y-auto px-4 py-4">
					<div
						className={cn(
							"rounded-xl border px-3.5 py-3.5 transition-colors",
							isWinning ? "border-[#b7e4c7] bg-[#eefbf1]" : "border-[#eee] bg-[#fafafa]",
						)}
					>
						<div className="flex items-end justify-between gap-3">
							<div>
								<p className="text-[0.7rem] text-[#3d3d3d]">Current high</p>
								<p
									className={cn(
										"mt-0.5 text-2xl font-semibold tabular-nums text-[#0f1419]",
										pulse && "text-[#1a7a3a]",
									)}
								>
									{formatPkr(container.currentBidPkr)}
								</p>
								<p className="mt-1 text-xs text-[#3d3d3d]">
									{formatVol(container.currentBidPkr)} Vol · {container.bidCount} bids · {countdown.label}
								</p>
							</div>
							<div className="text-right">
								<p className="text-2xl font-semibold tabular-nums text-[#0f1419]">{heat}%</p>
								<p className="text-[0.65rem] text-[#3d3d3d]">heat</p>
								{isWinning ? (
									<span className="mt-1 inline-flex items-center gap-1 rounded-full bg-[#1a7a3a] px-2 py-0.5 text-[0.65rem] font-semibold text-white">
										<Trophy className="h-3 w-3" /> Winning
									</span>
								) : (
									<span className="mt-1 inline-flex items-center gap-1 text-[0.65rem] font-medium text-[#1a7a3a]">
										<Flame className="h-3.5 w-3.5" /> Live
									</span>
								)}
							</div>
						</div>
						{celebrating && (
							<p className="bidbox-celebrate mt-2 text-sm font-medium text-[#1a7a3a]">
								High bid locked — you&apos;re in the lead!
							</p>
						)}
					</div>

					<div>
						<p className="mb-2 text-[0.7rem] font-medium text-[#3d3d3d]">Order book</p>
						<ul className="divide-y divide-[#f0f0f0] overflow-hidden rounded-xl border border-[#eee]">
							{board.slice(0, 5).map((row, i) => (
								<li
									key={`${row.name}-${row.amountPkr}-${i}`}
									className={cn(
										"flex items-center justify-between px-3 py-2.5 text-sm",
										row.isYou && "bg-[#eefbf1]",
									)}
								>
									<span className={cn(row.isYou && "font-semibold text-[#1a7a3a]")}>
										{i + 1}. {row.name}
									</span>
									<span className="font-medium tabular-nums text-[#0f1419]">{formatPkr(row.amountPkr)}</span>
								</li>
							))}
						</ul>
					</div>

					{canBid && !countdown.ended ? (
						<form onSubmit={submit} className="space-y-3">
							<label className="block">
								<span className="text-[0.7rem] font-medium text-[#3d3d3d]">Your bid (PKR)</span>
								<input
									type="number"
									min={minNext}
									step={25000}
									value={amount}
									onChange={(e) => setAmount(e.target.value)}
									className="mt-1.5 w-full rounded-xl border border-[#e5e5e5] bg-white px-3 py-2.5 text-base tabular-nums outline-none focus:border-[#1a7a3a] focus:ring-2 focus:ring-[#1a7a3a]/20"
								/>
							</label>
							{error && <p className="text-sm text-[#c23b3b]">{error}</p>}
							<button
								type="submit"
								className="bidbox-place-bid-btn w-full rounded-xl bg-[#1a7a3a] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#156b32]"
							>
								Place bid
							</button>
						</form>
					) : (
						<p className="rounded-xl border border-[#eee] bg-[#fafafa] px-3 py-3 text-sm text-[#3d3d3d]">
							Bidding is closed for this container.
						</p>
					)}

					<p className="flex items-start gap-2 text-xs leading-relaxed text-[#3d3d3d]">
						<ShieldCheck className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#1a7a3a]" />
						If you win, BidBox holds funds in escrow until delivery in Pakistan and a third-party inspection
						certificate is issued.
					</p>
				</div>
			</div>
		</div>
	);
}
