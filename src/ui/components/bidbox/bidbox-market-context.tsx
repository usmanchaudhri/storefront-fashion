"use client";

import * as React from "react";
import { bidboxContainers, type BidBoxContainer } from "@/config/bidbox/containers";

type BidLeader = { name: string; amountPkr: number; isYou?: boolean };

type PlaceBidResult = { ok: true } | { ok: false; error: string };

type MarketState = {
	containers: BidBoxContainer[];
	leaders: Record<string, BidLeader[]>;
	winningIds: Set<string>;
	placeBid: (containerId: string, amountPkr: number) => PlaceBidResult;
	/** Mock rival: bump above current high without marking you as winner */
	applyRivalBid: (containerId: string, amountPkr: number) => void;
	getContainer: (id: string) => BidBoxContainer | undefined;
};

const BidBoxMarketContext = React.createContext<MarketState | null>(null);

function initialLeaders(): Record<string, BidLeader[]> {
	const map: Record<string, BidLeader[]> = {};
	for (const c of bidboxContainers) {
		map[c.id] = [
			{ name: "Top bidder", amountPkr: c.currentBidPkr },
			{ name: "Runner-up", amountPkr: Math.round(c.currentBidPkr * 0.96) },
			{ name: "Third place", amountPkr: Math.round(c.currentBidPkr * 0.93) },
		];
	}
	return map;
}

const rivalNames = ["Karachi Traders", "Lahore Wholesale Co.", "Faisalabad Mart", "Multan Imports"];

export function BidBoxMarketProvider({ children }: { children: React.ReactNode }) {
	const [containers, setContainers] = React.useState(() => bidboxContainers.map((c) => ({ ...c })));
	const [leaders, setLeaders] = React.useState(initialLeaders);
	const [winningIds, setWinningIds] = React.useState<Set<string>>(() => new Set());
	const containersRef = React.useRef(containers);
	const leadersRef = React.useRef(leaders);

	React.useEffect(() => {
		containersRef.current = containers;
	}, [containers]);

	React.useEffect(() => {
		leadersRef.current = leaders;
	}, [leaders]);

	const placeBid = React.useCallback((containerId: string, amountPkr: number): PlaceBidResult => {
		const container = containersRef.current.find((c) => c.id === containerId);
		if (!container) {
			return { ok: false, error: "Container not found." };
		}
		if (container.status === "inspecting" || container.status === "delivered") {
			return { ok: false, error: "Bidding is closed for this container." };
		}
		if (amountPkr <= container.currentBidPkr) {
			return {
				ok: false,
				error: `Bid must be higher than ${container.currentBidPkr.toLocaleString("en-PK")} PKR.`,
			};
		}

		setContainers((prev) =>
			prev.map((c) =>
				c.id === containerId
					? {
							...c,
							currentBidPkr: amountPkr,
							bidCount: c.bidCount + 1,
						}
					: c,
			),
		);
		setLeaders((prev) => {
			const existing = (prev[containerId] ?? []).filter((l) => !l.isYou);
			return {
				...prev,
				[containerId]: [{ name: "You", amountPkr, isYou: true }, ...existing.slice(0, 4)],
			};
		});
		setWinningIds((prev) => new Set(prev).add(containerId));
		return { ok: true };
	}, []);

	const applyRivalBid = React.useCallback((containerId: string, amountPkr: number) => {
		const container = containersRef.current.find((c) => c.id === containerId);
		if (!container || amountPkr <= container.currentBidPkr) return;
		if (container.status !== "live" && container.status !== "ending-soon") return;

		const name = rivalNames[Math.floor(Math.random() * rivalNames.length)] ?? "Rival bidder";
		const you = (leadersRef.current[containerId] ?? []).find((l) => l.isYou);
		const rest = (leadersRef.current[containerId] ?? []).filter((l) => !l.isYou);

		setContainers((prev) =>
			prev.map((c) =>
				c.id === containerId ? { ...c, currentBidPkr: amountPkr, bidCount: c.bidCount + 1 } : c,
			),
		);

		if (you && you.amountPkr >= amountPkr) {
			setLeaders((prev) => ({
				...prev,
				[containerId]: [you, { name, amountPkr }, ...rest.filter((l) => l.name !== name)].slice(0, 5),
			}));
			return;
		}

		setLeaders((prev) => ({
			...prev,
			[containerId]: [{ name, amountPkr }, ...rest].slice(0, 5),
		}));
		setWinningIds((ids) => {
			const copy = new Set(ids);
			copy.delete(containerId);
			return copy;
		});
	}, []);

	const getContainer = React.useCallback((id: string) => containers.find((c) => c.id === id), [containers]);

	const value = React.useMemo(
		() => ({ containers, leaders, winningIds, placeBid, applyRivalBid, getContainer }),
		[containers, leaders, winningIds, placeBid, applyRivalBid, getContainer],
	);

	return <BidBoxMarketContext.Provider value={value}>{children}</BidBoxMarketContext.Provider>;
}

export function useBidBoxMarket() {
	const ctx = React.useContext(BidBoxMarketContext);
	if (!ctx) {
		throw new Error("useBidBoxMarket must be used within BidBoxMarketProvider");
	}
	return ctx;
}
